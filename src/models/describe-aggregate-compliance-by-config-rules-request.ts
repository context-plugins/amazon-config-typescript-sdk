import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configRuleComplianceFiltersSchema,
  type ConfigRuleComplianceFilters,
} from "./config-rule-compliance-filters.js";

export type DescribeAggregateComplianceByConfigRulesRequest = {
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  filters?: ConfigRuleComplianceFilters;
  /**
   * The maximum number of evaluation results returned on each page. The default is maximum. If you
   * specify 0, Config uses the default.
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

export const describeAggregateComplianceByConfigRulesRequestSchema: Schema<DescribeAggregateComplianceByConfigRulesRequest> =
  s.object<DescribeAggregateComplianceByConfigRulesRequest>(
    {
      configurationAggregatorName: s.string(),
      filters: s.optional(s.lazy(() => configRuleComplianceFiltersSchema)),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configurationAggregatorName: "ConfigurationAggregatorName",
        filters: "Filters",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
