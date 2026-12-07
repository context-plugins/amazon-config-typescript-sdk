import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateComplianceByConfigRuleSchema,
  type AggregateComplianceByConfigRule,
} from "./aggregate-compliance-by-config-rule.js";

export type DescribeAggregateComplianceByConfigRulesResponse = {
  /** Returns a list of AggregateComplianceByConfigRule object. */
  aggregateComplianceByConfigRules?: AggregateComplianceByConfigRule[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAggregateComplianceByConfigRulesResponseSchema: Schema<DescribeAggregateComplianceByConfigRulesResponse> =
  s.object<DescribeAggregateComplianceByConfigRulesResponse>(
    {
      aggregateComplianceByConfigRules: s.optional(
        s.array(s.lazy(() => aggregateComplianceByConfigRuleSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        aggregateComplianceByConfigRules: "AggregateComplianceByConfigRules",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
