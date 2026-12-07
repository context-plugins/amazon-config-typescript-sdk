import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeConfigRulesFiltersSchema,
  type DescribeConfigRulesFilters,
} from "./describe-config-rules-filters.js";

export type DescribeConfigRulesRequest = {
  /**
   * The names of the Config rules for which you want details. If you do not specify any names,
   * Config returns details for all your rules.
   */
  configRuleNames?: string[];
  filters?: DescribeConfigRulesFilters;
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigRulesRequestSchema: Schema<DescribeConfigRulesRequest> =
  s.object<DescribeConfigRulesRequest>(
    {
      configRuleNames: s.optional(s.array(s.string())),
      filters: s.optional(s.lazy(() => describeConfigRulesFiltersSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configRuleNames: "ConfigRuleNames",
        filters: "Filters",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
