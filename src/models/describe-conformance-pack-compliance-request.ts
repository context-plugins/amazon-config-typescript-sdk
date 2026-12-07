import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackComplianceFiltersSchema,
  type ConformancePackComplianceFilters,
} from "./conformance-pack-compliance-filters.js";

export type DescribeConformancePackComplianceRequest = {
  /** Name of the conformance pack. */
  conformancePackName: string;
  filters?: ConformancePackComplianceFilters;
  /** The maximum number of Config rules within a conformance pack are returned on each page. */
  limit?: number;
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConformancePackComplianceRequestSchema: Schema<DescribeConformancePackComplianceRequest> =
  s.object<DescribeConformancePackComplianceRequest>(
    {
      conformancePackName: s.string(),
      filters: s.optional(s.lazy(() => conformancePackComplianceFiltersSchema)),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        conformancePackName: "ConformancePackName",
        filters: "Filters",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
