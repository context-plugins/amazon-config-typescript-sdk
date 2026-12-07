import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteOrganizationConfigRuleRequest = {
  /** The name of organization Config rule that you want to delete. */
  organizationConfigRuleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteOrganizationConfigRuleRequestSchema: Schema<DeleteOrganizationConfigRuleRequest> =
  s.object<DeleteOrganizationConfigRuleRequest>(
    {
      organizationConfigRuleName: s.string(),
      _keysMap: {
        organizationConfigRuleName: "OrganizationConfigRuleName",
      },
    },
    { additionalProperties: s.json() },
  );
