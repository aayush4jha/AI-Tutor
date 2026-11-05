import { CALCULATOR_TOOL, type CalculatorResult, runCalculator } from "./tools/calculator";
import type { AiProvider, AiTier, Effort, ProviderMessage, StopReason, TokenUsage } from "./types";

export type OrchestratorEvent = { type: "text"; text: string } | { type: "verification"; record: CalculatorResult };

export type ToolLoopResult = {
  text: string;
  verifications: CalculatorResult[];
  usage: TokenUsage;
  model: string;
  stopReason: StopReason | "tool_limit";
  rounds: number;
};

export const MAX_TOOL_ROUNDS = 6;

/**
 * Runs model turns until the model stops calling tools. Text from every round is streamed and joined; each
 * calculator call is executed locally, recorded, and returned to the model as a tool result.
 */
export async function runToolLoop(args: {
  provider: AiProvider;
  tier: AiTier;
  system: string;
  messages: ProviderMessage[];
  effort?: Effort;
  maxTokens?: number;
  onEvent: (event: OrchestratorEvent) => void;
}): Promise<ToolLoopResult> {
  const conversation = [...args.messages];
  const usage: TokenUsage = { inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0 };
  const verifications: CalculatorResult[] = [];
  let text = "";
  let model = args.provider.modelFor(args.tier);

  for (let round = 1; ; round++) {
    let roundText = "";
    const separate = text.length > 0;
    const result = await args.provider.streamTurn(
      { tier: args.tier, system: args.system, messages: conversation, tools: [CALCULATOR_TOOL], maxTokens: args.maxTokens ?? 16_000, effort: args.effort },
      (event) => {
        const chunk = separate && roundText.length === 0 ? `\n\n${event.text}` : event.text;
        roundText += chunk;
        args.onEvent({ type: "text", text: chunk });
      },
    );
    text += roundText;
    model = result.model;
    usage.inputTokens += result.usage.inputTokens;
    usage.outputTokens += result.usage.outputTokens;
    usage.cacheReadTokens += result.usage.cacheReadTokens;
    usage.cacheWriteTokens += result.usage.cacheWriteTokens;

    const wantsTools = result.stopReason === "tool_use" && result.toolCalls.length > 0;
    if (!wantsTools) return { text, verifications, usage, model, stopReason: result.stopReason, rounds: round };
    if (round >= MAX_TOOL_ROUNDS) return { text, verifications, usage, model, stopReason: "tool_limit", rounds: round };

    conversation.push({ role: "assistant_replay", replay: result.replay });
    conversation.push({
      role: "tool_results",
      results: result.toolCalls.map((call) => {
        if (call.name !== CALCULATOR_TOOL.name) return { callId: call.id, content: `Unknown tool "${call.name}".`, isError: true };
        const record = runCalculator(call.input);
        verifications.push(record);
        args.onEvent({ type: "verification", record });
        return record.error
          ? { callId: call.id, content: `Error: ${record.error}`, isError: true }
          : { callId: call.id, content: record.result!, isError: false };
      }),
    });
  }
}
