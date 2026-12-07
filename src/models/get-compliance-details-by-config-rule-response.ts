import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationResultSchema, type EvaluationResult } from "./evaluation-result.js";

export type GetComplianceDetailsByConfigRuleResponse = {
  /** Indicates whether the Amazon Web Services resource complies with the specified Config rule. */
  evaluationResults?: EvaluationResult[];
  /**
   * The string that you use in a subsequent request to get the next page of results in a paginated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComplianceDetailsByConfigRuleResponseSchema: Schema<GetComplianceDetailsByConfigRuleResponse> =
  s.object<GetComplianceDetailsByConfigRuleResponse>(
    {
      evaluationResults: s.optional(s.array(s.lazy(() => evaluationResultSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        evaluationResults: "EvaluationResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
