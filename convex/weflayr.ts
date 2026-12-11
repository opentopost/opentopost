import { generateText, Output } from "ai";
import { z } from "zod";
import { lastDays } from "convex-weflayr";
import { internalAction, internalQuery } from "./_generated/server";
import { gatewayEnabled, gatewayModel, metadataHeader, weflayr } from "./lib/weflayr";

/**
 * Checks the Weflayr gateway the way opentopost calls it: the AI SDK, a structured answer, and the metadata header.
 * Run it with: npx convex run weflayr:smokeTest
 * It sends a few cents of traffic under the call name "smoke-test", so it never mixes with a real call's benchmark.
 */
export const smokeTest = internalAction({
  args: {},
  handler: async () => {
    const models = ["claude-opus-5-5", "claude-sonnet-5-5", "gemini-3.5-flash-lite"];
    const results = [];
    for (const modelId of models) {
      const started = Date.now();
      try {
        const result = await generateText({
          model: gatewayModel(modelId),
          output: Output.object({ schema: z.object({ verdict: z.enum(["keep", "drop"]), reason: z.string() }) }),
          prompt: "Idea: a post about how our team cut deploy time in half. Is it worth posting? Answer in the schema.",
          maxRetries: 0,
          headers: {
            "x-weflayr-metadata": metadataHeader({ customerName: "opentopost-smoke-test", plan: "test" }, "smoke-test"),
          },
        });
        results.push({
          modelId,
          ok: true,
          ms: Date.now() - started,
          output: result.output,
          usage: result.usage,
          warnings: result.response?.body && typeof result.response.body === "object" ? (result.response.body as Record<string, unknown>).weflayr_warnings ?? null : null,
        });
      } catch (error) {
        results.push({ modelId, ok: false, ms: Date.now() - started, error: error instanceof Error ? error.message : String(error) });
      }
    }
    return { gatewayEnabledForAll: gatewayEnabled("*"), results };
  },
});

/**
 * What the gateway calls cost per workspace, per call name and per feature over the last 30 days, as saved by convex-weflayr.
 * Run it after a real scan or draft: npx convex run weflayr:usage
 */
export const usage = internalQuery({
  args: {},
  handler: async (ctx) => {
    const range = lastDays(30);
    return {
      byCustomer: await weflayr.usageByCustomer(ctx, range),
      byCall: await weflayr.usageByCall(ctx, range),
      byFeature: await weflayr.usageByFeature(ctx, range),
      recent: await weflayr.recentCalls(ctx, { limit: 10 }),
    };
  },
});
