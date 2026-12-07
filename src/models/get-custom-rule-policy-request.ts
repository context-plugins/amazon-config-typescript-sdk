import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCustomRulePolicyRequest = {
  /** The name of your Config Custom Policy rule. */
  configRuleName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCustomRulePolicyRequestSchema: Schema<GetCustomRulePolicyRequest> =
  s.object<GetCustomRulePolicyRequest>(
    {
      configRuleName: s.optional(s.string()),
      _keysMap: {
        configRuleName: "ConfigRuleName",
      },
    },
    { additionalProperties: s.json() },
  );
