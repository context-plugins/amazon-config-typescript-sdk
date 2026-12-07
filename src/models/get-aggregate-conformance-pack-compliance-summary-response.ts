import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateConformancePackComplianceSummarySchema,
  type AggregateConformancePackComplianceSummary,
} from "./aggregate-conformance-pack-compliance-summary.js";

export type GetAggregateConformancePackComplianceSummaryResponse = {
  /** Returns a list of AggregateConformancePackComplianceSummary object. */
  aggregateConformancePackComplianceSummaries?: AggregateConformancePackComplianceSummary[];
  /** Groups the result based on Amazon Web Services account ID or Amazon Web Services Region. */
  groupByKey?: string;
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAggregateConformancePackComplianceSummaryResponseSchema: Schema<GetAggregateConformancePackComplianceSummaryResponse> =
  s.object<GetAggregateConformancePackComplianceSummaryResponse>(
    {
      aggregateConformancePackComplianceSummaries: s.optional(
        s.array(s.lazy(() => aggregateConformancePackComplianceSummarySchema)),
      ),
      groupByKey: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        aggregateConformancePackComplianceSummaries: "AggregateConformancePackComplianceSummaries",
        groupByKey: "GroupByKey",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
