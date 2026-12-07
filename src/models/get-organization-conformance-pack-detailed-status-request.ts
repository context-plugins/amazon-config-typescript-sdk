import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationResourceDetailedStatusFiltersSchema,
  type OrganizationResourceDetailedStatusFilters,
} from "./organization-resource-detailed-status-filters.js";

export type GetOrganizationConformancePackDetailedStatusRequest = {
  /**
   * The name of organization conformance pack for which you want status details for member
   * accounts.
   */
  organizationConformancePackName: string;
  filters?: OrganizationResourceDetailedStatusFilters;
  /**
   * The maximum number of OrganizationConformancePackDetailedStatuses returned on each page. If you
   * do not specify a number, Config uses the default. The default is 100.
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

export const getOrganizationConformancePackDetailedStatusRequestSchema: Schema<GetOrganizationConformancePackDetailedStatusRequest> =
  s.object<GetOrganizationConformancePackDetailedStatusRequest>(
    {
      organizationConformancePackName: s.string(),
      filters: s.optional(s.lazy(() => organizationResourceDetailedStatusFiltersSchema)),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationConformancePackName: "OrganizationConformancePackName",
        filters: "Filters",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
