import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationConfigRuleStatusSchema,
  type OrganizationConfigRuleStatus,
} from "./organization-config-rule-status.js";

export type DescribeOrganizationConfigRuleStatusesResponse = {
  /** A list of OrganizationConfigRuleStatus objects. */
  organizationConfigRuleStatuses?: OrganizationConfigRuleStatus[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrganizationConfigRuleStatusesResponseSchema: Schema<DescribeOrganizationConfigRuleStatusesResponse> =
  s.object<DescribeOrganizationConfigRuleStatusesResponse>(
    {
      organizationConfigRuleStatuses: s.optional(s.array(s.lazy(() => organizationConfigRuleStatusSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationConfigRuleStatuses: "OrganizationConfigRuleStatuses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
