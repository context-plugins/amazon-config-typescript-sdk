import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configRuleComplianceSummaryFiltersSchema,
  type ConfigRuleComplianceSummaryFilters,
} from "./config-rule-compliance-summary-filters.js";
import { groupByKeySchema, type GroupByKey } from "./group-by-key.js";

export type GetAggregateConfigRuleComplianceSummaryRequest = {
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  filters?: ConfigRuleComplianceSummaryFilters;
  /** Groups the result based on ACCOUNT_ID or AWS_REGION. */
  groupByKey?: GroupByKey;
  /**
   * The maximum number of evaluation results returned on each page. The default is 1000. You cannot
   * specify a number greater than 1000. If you specify 0, Config uses the default.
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

export const getAggregateConfigRuleComplianceSummaryRequestSchema: Schema<GetAggregateConfigRuleComplianceSummaryRequest> =
  s.object<GetAggregateConfigRuleComplianceSummaryRequest>(
    {
      configurationAggregatorName: s.string(),
      filters: s.optional(s.lazy(() => configRuleComplianceSummaryFiltersSchema)),
      groupByKey: s.optional(s.lazy(() => groupByKeySchema)),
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
