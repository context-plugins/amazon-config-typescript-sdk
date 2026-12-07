import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { complianceByConfigRuleSchema, type ComplianceByConfigRule } from "./compliance-by-config-rule.js";

export type DescribeComplianceByConfigRuleResponse = {
  /** Indicates whether each of the specified Config rules is compliant. */
  complianceByConfigRules?: ComplianceByConfigRule[];
  /**
   * The string that you use in a subsequent request to get the next page of results in a paginated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComplianceByConfigRuleResponseSchema: Schema<DescribeComplianceByConfigRuleResponse> =
  s.object<DescribeComplianceByConfigRuleResponse>(
    {
      complianceByConfigRules: s.optional(s.array(s.lazy(() => complianceByConfigRuleSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        complianceByConfigRules: "ComplianceByConfigRules",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
