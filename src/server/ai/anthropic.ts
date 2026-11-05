import Anthropic from "@anthropic-ai/sdk";
import { env } from "@/server/platform/env";
import {
  type AiProvider,
  AiProviderError,
  type AiTier,
  type ProviderMessage,
  type StopReason,
  type TurnEvent,
  type TurnRequest,
  type TurnResult,
} from "./types";

type MessageParam = Anthropic.Beta.Messages.BetaMessageParam;
type ContentBlockParam = Anthropic.Beta.Messages.BetaContentBlockParam;

function toAnthropicMessages(messages: ProviderMessage[]): MessageParam[] {
  return messages.map((m): MessageParam => {
    switch (m.role) {
      case "user":
        return {
          role: "user",
          content: m.parts.map((p): ContentBlockParam =>
            p.type === "text"
              ? { type: "text", text: p.text }
              : { type: "image", source: { type: "base64", media_type: p.mediaType, data: p.base64 } },
          ),
        };
      case "assistant":
        return { role: "assistant", content: m.text };
      case "assistant_replay":
        // The exact content blocks the API returned (thinking, text, tool_use) — replayed unchanged within
        // the tool loop, as preserved thinking requires.
        return { role: "assistant", content: m.replay as ContentBlockParam[] };
      case "tool_results":
        return {
          role: "user",
          content: m.results.map((r) => ({ type: "tool_result", tool_use_id: r.callId, content: r.content, is_error: r.isError })),
        };
    }
  });
}

function mapStopReason(reason: string | null): StopReason {
  switch (reason) {
    case "end_turn":
    case "stop_sequence":
      return "end_turn";
    case "tool_use":
      return "tool_use";
    case "max_tokens":
      return "max_tokens";
    case "refusal":
      return "refusal";
    default:
      return "other";
  }
}

function classify(error: unknown): AiProviderError {
  if (error instanceof AiProviderError) return error;
  if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
    return new AiProviderError("The AI provider rejected our credentials.", "auth", false);
  }
  if (error instanceof Anthropic.RateLimitError) {
    return new AiProviderError("The AI service is busy right now. Please try again in a minute.", "rate_limited", true);
  }
  if (error instanceof Anthropic.BadRequestError || error instanceof Anthropic.UnprocessableEntityError) {
    return new AiProviderError("The AI service could not process this request.", "bad_request", false);
  }
  if (error instanceof Anthropic.InternalServerError) {
    return new AiProviderError("The AI service is temporarily unavailable. Please try again.", "overloaded", true);
  }
  if (error instanceof Anthropic.APIConnectionError) {
    return new AiProviderError("Couldn't reach the AI service. Please try again.", "network", true);
  }
  if (error instanceof Anthropic.APIError) {
    return new AiProviderError("The AI service returned an error.", "unknown", true);
  }
  return new AiProviderError("Something went wrong while generating the answer.", "unknown", false);
}

export class AnthropicProvider implements AiProvider {
  readonly id = "anthropic";
  private client: Anthropic | null = null;

  isConfigured() {
    return Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);
  }

  modelFor(tier: AiTier) {
    return tier === "fast" ? env().AI_MODEL_FAST : env().AI_MODEL_TUTOR;
  }

  private getClient() {
    if (!this.isConfigured()) throw new AiProviderError("AI is not configured on this server.", "not_configured", false);
    this.client ??= new Anthropic({ maxRetries: 2, timeout: 120_000 });
    return this.client;
  }

  async streamTurn(request: TurnRequest, onEvent: (event: TurnEvent) => void): Promise<TurnResult> {
    const client = this.getClient();
    const model = this.modelFor(request.tier);
    try {
      const stream = client.beta.messages.stream({
        model,
        max_tokens: request.maxTokens,
        // Stable system prompt first, cached; per-turn context travels in the user message.
        system: [{ type: "text", text: request.system, cache_control: { type: "ephemeral" } }],
        messages: toAnthropicMessages(request.messages),
        // Tool inputs here are a single short expression, so eager input streaming is left off: the API then
        // validates the input against the schema, and there is no partial-JSON recovery to handle mid-stream.
        tools: request.tools.map((t) => ({
          name: t.name,
          description: t.description,
          input_schema: t.inputSchema as Anthropic.Beta.Messages.BetaTool.InputSchema,
        })),
        output_config: request.effort ? { effort: request.effort } : undefined,
        // Server-side refusal fallback: a declined request is re-run on Anthropic's recommended fallback model.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
      });
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          onEvent({ type: "text_delta", text: event.delta.text });
        }
      }
      const message = await stream.finalMessage();
      const text = message.content
        .filter((b): b is Anthropic.Beta.Messages.BetaTextBlock => b.type === "text")
        .map((b) => b.text)
        .join("");
      const toolCalls = message.content
        .filter((b): b is Anthropic.Beta.Messages.BetaToolUseBlock => b.type === "tool_use")
        .map((b) => ({ id: b.id, name: b.name, input: b.input }));
      return {
        stopReason: mapStopReason(message.stop_reason),
        text,
        toolCalls,
        usage: {
          inputTokens: message.usage.input_tokens,
          outputTokens: message.usage.output_tokens,
          cacheReadTokens: message.usage.cache_read_input_tokens ?? 0,
          cacheWriteTokens: message.usage.cache_creation_input_tokens ?? 0,
        },
        model: message.model,
        replay: message.content,
      };
    } catch (error) {
      throw classify(error);
    }
  }
}
