import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { organizationConfigRuleSchema, type OrganizationConfigRule } from "./organization-config-rule.js";

export type DescribeOrganizationConfigRulesResponse = {
  /** Returns a list of OrganizationConfigRule objects. */
  organizationConfigRules?: OrganizationConfigRule[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrganizationConfigRulesResponseSchema: Schema<DescribeOrganizationConfigRulesResponse> =
  s.object<DescribeOrganizationConfigRulesResponse>(
    {
      organizationConfigRules: s.optional(s.array(s.lazy(() => organizationConfigRuleSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationConfigRules: "OrganizationConfigRules",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
