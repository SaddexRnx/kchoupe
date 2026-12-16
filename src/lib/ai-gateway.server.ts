import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const FALLBACK_URL = "https://ai.gateway.lovable.dev/v1";

/**
 * Where KC's built-in AI runs. Set AI_GATEWAY_URL and AI_GATEWAY_API_KEY to use
 * any OpenAI-compatible provider that serves the same model names (OpenRouter,
 * for example). Without them it uses the gateway of the current host.
 */
export function aiGatewayConfig() {
  const ownKey = process.env.AI_GATEWAY_API_KEY;
  const ownUrl = process.env.AI_GATEWAY_URL?.replace(/\/+$/, "");
  if (ownKey && ownUrl) {
    return { baseURL: ownUrl, headers: { Authorization: `Bearer ${ownKey}` } as Record<string, string> };
  }
  const hostKey = process.env.LOVABLE_API_KEY;
  if (!hostKey) throw new Error("Built-in AI is not configured. Set AI_GATEWAY_URL and AI_GATEWAY_API_KEY.");
  return {
    baseURL: FALLBACK_URL,
    headers: { Authorization: `Bearer ${hostKey}`, "Lovable-API-Key": hostKey } as Record<string, string>,
  };
}

export function createAiGatewayProvider() {
  return createOpenAICompatible({ name: "kc", ...aiGatewayConfig() });
}
