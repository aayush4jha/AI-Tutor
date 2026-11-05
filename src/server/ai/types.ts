/**
 * Provider-agnostic AI interfaces. Product code depends on these, never on a vendor SDK.
 * A provider streams ONE model turn; the orchestrator owns the tool loop, guardrails and persistence.
 */

export type AiTier = "tutor" | "fast";
export type Effort = "low" | "medium" | "high";

export type ImageMediaType = "image/png" | "image/jpeg" | "image/webp" | "image/gif";

export type UserPart = { type: "text"; text: string } | { type: "image"; mediaType: ImageMediaType; base64: string };

export type ProviderMessage =
  | { role: "user"; parts: UserPart[] }
  /** A completed earlier assistant turn, as plain text. */
  | { role: "assistant"; text: string }
  /** The provider's own record of a turn inside the current tool loop; replayed unchanged. */
  | { role: "assistant_replay"; replay: unknown }
  | { role: "tool_results"; results: { callId: string; content: string; isError: boolean }[] };

export type ToolSpec = {
  name: string;
  description: string;
  /** JSON Schema for the input object. */
  inputSchema: Record<string, unknown>;
};

export type ToolCall = { id: string; name: string; input: unknown };

export type TurnEvent = { type: "text_delta"; text: string };

export type TokenUsage = {
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
};

export type StopReason = "end_turn" | "tool_use" | "max_tokens" | "refusal" | "other";

export type TurnResult = {
  stopReason: StopReason;
  text: string;
  toolCalls: ToolCall[];
  usage: TokenUsage;
  model: string;
  replay: unknown;
};

export type TurnRequest = {
  tier: AiTier;
  /** Stable across a conversation so it can be cached. */
  system: string;
  messages: ProviderMessage[];
  tools: ToolSpec[];
  maxTokens: number;
  effort?: Effort;
};

export interface AiProvider {
  readonly id: string;
  isConfigured(): boolean;
  modelFor(tier: AiTier): string;
  streamTurn(request: TurnRequest, onEvent: (event: TurnEvent) => void): Promise<TurnResult>;
}

/** A provider failure, classified for the UI and for quota accounting. */
export class AiProviderError extends Error {
  constructor(
    message: string,
    readonly kind: "not_configured" | "rate_limited" | "overloaded" | "bad_request" | "auth" | "network" | "unknown",
    readonly retryable: boolean,
  ) {
    super(message);
    this.name = "AiProviderError";
  }
}
