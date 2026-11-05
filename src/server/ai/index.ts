import { AnthropicProvider } from "./anthropic";
import type { AiProvider } from "./types";

let provider: AiProvider | undefined;

export function getAiProvider(): AiProvider {
  provider ??= new AnthropicProvider();
  return provider;
}

/** Tests install a scripted provider; production never calls this. */
export function setAiProviderForTesting(p: AiProvider | undefined) {
  provider = p;
}
