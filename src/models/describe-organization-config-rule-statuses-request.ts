import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeOrganizationConfigRuleStatusesRequest = {
  /**
   * The names of organization Config rules for which you want status details. If you do not specify
   * any names, Config returns details for all your organization Config rules.
   */
  organizationConfigRuleNames?: string[];
  /**
   * The maximum number of OrganizationConfigRuleStatuses returned on each page. If you do no
   * specify a number, Config uses the default. The default is 100.
   */
  limit?: number;
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrganizationConfigRuleStatusesRequestSchema: Schema<DescribeOrganizationConfigRuleStatusesRequest> =
  s.object<DescribeOrganizationConfigRuleStatusesRequest>(
    {
      organizationConfigRuleNames: s.optional(s.array(s.string())),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationConfigRuleNames: "OrganizationConfigRuleNames",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
