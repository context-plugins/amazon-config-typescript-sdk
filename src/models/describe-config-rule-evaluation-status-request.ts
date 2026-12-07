import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeConfigRuleEvaluationStatusRequest = {
  /**
   * The name of the Config managed rules for which you want status information. If you do not
   * specify any names, Config returns status information for all Config managed rules that you use.
   */
  configRuleNames?: string[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /**
   * The number of rule evaluation results that you want returned. This parameter is required if the
   * rule limit for your account is more than the default of 1000 rules. For information about
   * requesting a rule limit increase, see Config Limits in the Amazon Web Services General
   * Reference Guide.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigRuleEvaluationStatusRequestSchema: Schema<DescribeConfigRuleEvaluationStatusRequest> =
  s.object<DescribeConfigRuleEvaluationStatusRequest>(
    {
      configRuleNames: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        configRuleNames: "ConfigRuleNames",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
