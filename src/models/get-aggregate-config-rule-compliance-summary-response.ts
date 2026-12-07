import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateComplianceCountSchema,
  type AggregateComplianceCount,
} from "./aggregate-compliance-count.js";

export type GetAggregateConfigRuleComplianceSummaryResponse = {
  /** Groups the result based on ACCOUNT_ID or AWS_REGION. */
  groupByKey?: string;
  /** Returns a list of AggregateComplianceCounts object. */
  aggregateComplianceCounts?: AggregateComplianceCount[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAggregateConfigRuleComplianceSummaryResponseSchema: Schema<GetAggregateConfigRuleComplianceSummaryResponse> =
  s.object<GetAggregateConfigRuleComplianceSummaryResponse>(
    {
      groupByKey: s.optional(s.string()),
      aggregateComplianceCounts: s.optional(s.array(s.lazy(() => aggregateComplianceCountSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        groupByKey: "GroupByKey",
        aggregateComplianceCounts: "AggregateComplianceCounts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
