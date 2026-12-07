import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCustomRulePolicyResponse = {
  /** The policy definition containing the logic for your Config Custom Policy rule. */
  policyText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCustomRulePolicyResponseSchema: Schema<GetCustomRulePolicyResponse> =
  s.object<GetCustomRulePolicyResponse>(
    {
      policyText: s.optional(s.string()),
      _keysMap: {
        policyText: "PolicyText",
      },
    },
    { additionalProperties: s.json() },
  );
