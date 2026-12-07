import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOrganizationCustomRulePolicyRequest = {
  /** The name of your organization Config Custom Policy rule. */
  organizationConfigRuleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOrganizationCustomRulePolicyRequestSchema: Schema<GetOrganizationCustomRulePolicyRequest> =
  s.object<GetOrganizationCustomRulePolicyRequest>(
    {
      organizationConfigRuleName: s.string(),
      _keysMap: {
        organizationConfigRuleName: "OrganizationConfigRuleName",
      },
    },
    { additionalProperties: s.json() },
  );
