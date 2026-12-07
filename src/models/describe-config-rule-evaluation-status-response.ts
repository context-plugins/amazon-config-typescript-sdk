import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configRuleEvaluationStatusSchema,
  type ConfigRuleEvaluationStatus,
} from "./config-rule-evaluation-status.js";

export type DescribeConfigRuleEvaluationStatusResponse = {
  /** Status information about your Config managed rules. */
  configRulesEvaluationStatus?: ConfigRuleEvaluationStatus[];
  /**
   * The string that you use in a subsequent request to get the next page of results in a paginated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigRuleEvaluationStatusResponseSchema: Schema<DescribeConfigRuleEvaluationStatusResponse> =
  s.object<DescribeConfigRuleEvaluationStatusResponse>(
    {
      configRulesEvaluationStatus: s.optional(s.array(s.lazy(() => configRuleEvaluationStatusSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configRulesEvaluationStatus: "ConfigRulesEvaluationStatus",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
