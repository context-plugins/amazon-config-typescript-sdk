import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOrganizationCustomRulePolicyResponse = {
  /** The policy definition containing the logic for your organization Config Custom Policy rule. */
  policyText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOrganizationCustomRulePolicyResponseSchema: Schema<GetOrganizationCustomRulePolicyResponse> =
  s.object<GetOrganizationCustomRulePolicyResponse>(
    {
      policyText: s.optional(s.string()),
      _keysMap: {
        policyText: "PolicyText",
      },
    },
    { additionalProperties: s.json() },
  );
