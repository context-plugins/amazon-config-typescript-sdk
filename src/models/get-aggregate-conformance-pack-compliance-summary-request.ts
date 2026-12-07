import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateConformancePackComplianceSummaryFiltersSchema,
  type AggregateConformancePackComplianceSummaryFilters,
} from "./aggregate-conformance-pack-compliance-summary-filters.js";
import {
  groupByKeyGetAggregateConformancePackComplianceSummaryRequestSchema,
  type GroupByKeyGetAggregateConformancePackComplianceSummaryRequest,
} from "./group-by-key-get-aggregate-conformance-pack-compliance-summary-request.js";

export type GetAggregateConformancePackComplianceSummaryRequest = {
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  filters?: AggregateConformancePackComplianceSummaryFilters;
  /** Groups the result based on Amazon Web Services account ID or Amazon Web Services Region. */
  groupByKey?: GroupByKeyGetAggregateConformancePackComplianceSummaryRequest;
  /**
   * The maximum number of results returned on each page. The default is maximum. If you specify 0,
   * Config uses the default.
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

export const getAggregateConformancePackComplianceSummaryRequestSchema: Schema<GetAggregateConformancePackComplianceSummaryRequest> =
  s.object<GetAggregateConformancePackComplianceSummaryRequest>(
    {
      configurationAggregatorName: s.string(),
      filters: s.optional(s.lazy(() => aggregateConformancePackComplianceSummaryFiltersSchema)),
      groupByKey: s.optional(
        s.lazy(() => groupByKeyGetAggregateConformancePackComplianceSummaryRequestSchema),
      ),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configurationAggregatorName: "ConfigurationAggregatorName",
        filters: "Filters",
        groupByKey: "GroupByKey",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
