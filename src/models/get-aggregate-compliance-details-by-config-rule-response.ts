import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateEvaluationResultSchema,
  type AggregateEvaluationResult,
} from "./aggregate-evaluation-result.js";

export type GetAggregateComplianceDetailsByConfigRuleResponse = {
  /** Returns an AggregateEvaluationResults object. */
  aggregateEvaluationResults?: AggregateEvaluationResult[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAggregateComplianceDetailsByConfigRuleResponseSchema: Schema<GetAggregateComplianceDetailsByConfigRuleResponse> =
  s.object<GetAggregateComplianceDetailsByConfigRuleResponse>(
    {
      aggregateEvaluationResults: s.optional(s.array(s.lazy(() => aggregateEvaluationResultSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        aggregateEvaluationResults: "AggregateEvaluationResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
