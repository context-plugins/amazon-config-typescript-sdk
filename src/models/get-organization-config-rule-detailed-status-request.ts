import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusDetailFiltersSchema, type StatusDetailFilters } from "./status-detail-filters.js";

export type GetOrganizationConfigRuleDetailedStatusRequest = {
  /**
   * The name of your organization Config rule for which you want status details for member
   * accounts.
   */
  organizationConfigRuleName: string;
  filters?: StatusDetailFilters;
  /**
   * The maximum number of OrganizationConfigRuleDetailedStatus returned on each page. If you do not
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

export const getOrganizationConfigRuleDetailedStatusRequestSchema: Schema<GetOrganizationConfigRuleDetailedStatusRequest> =
  s.object<GetOrganizationConfigRuleDetailedStatusRequest>(
    {
      organizationConfigRuleName: s.string(),
      filters: s.optional(s.lazy(() => statusDetailFiltersSchema)),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationConfigRuleName: "OrganizationConfigRuleName",
        filters: "Filters",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
