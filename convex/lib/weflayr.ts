import { Weflayr, GATEWAY_URL } from "convex-weflayr";
import { weflayrModel } from "convex-weflayr/ai-sdk";
import type { LanguageModel } from "ai";
import { components } from "../_generated/api";

export { GATEWAY_URL };

/** Every model call opentopost makes, mapped to the product feature it belongs to. A benchmark is set up per call name. */
export const CALL_FEATURES = {
  "scan-moments": "idea-scan",
  "score-ideas": "idea-scan",
  "draft-post": "post-drafting",
  "revise-post": "post-drafting",
  "repair-unsourced": "post-drafting",
  "fix-tells": "post-drafting",
  "verify-post": "post-drafting",
  "read-page": "voice-profile",
  "analyze-voice": "voice-profile",
} as const;

export type CallName = keyof typeof CALL_FEATURES;

/**
 * Names the feature, call and customer of every gateway call and stores each call's usage per workspace.
 * Which workspaces may use the gateway is decided below, by gatewayEnabled, so the component lets every one it is asked about through.
 */
export const weflayr = new Weflayr(components.weflayr, {
  features: CALL_FEATURES,
  allow: "*",
  // Dollars per million tokens, so each saved call carries a cost. Weflayr's dashboard shows $0.0522 for 4,529 tokens in and 1,703 out on this model.
  // Add a model here when a workspace uses it, or its calls are saved with a cost of 0.
  prices: { "claude-opus-5-5": { inputPerMillion: 4, outputPerMillion: 20 } },
});

/**
 * The gateway is used only for workspaces named in WEFLAYR_WORKSPACE_IDS (comma separated, or "*" for all),
 * and only when WEFLAYR_API_KEY is set. Prompts hold a team's Slack, GitHub and Linear text, so a workspace
 * is never sent through the gateway unless it is listed.
 */
export function gatewayEnabled(workspaceId: string): boolean {
  if (!process.env.WEFLAYR_API_KEY) return false;
  const ids = (process.env.WEFLAYR_WORKSPACE_IDS ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  return ids.includes("*") || ids.includes(workspaceId);
}

export function gatewayModel(modelId: string): LanguageModel {
  return weflayrModel(weflayr, modelId);
}

export type GatewayContext = { customerName: string; plan: string };

/** The x-weflayr-metadata header: which feature, call and customer a gateway call is for. */
export function metadataHeader(context: GatewayContext, callName: string): string {
  return weflayr.metadata({ customer: context.customerName, plan: context.plan, call: callName });
}
