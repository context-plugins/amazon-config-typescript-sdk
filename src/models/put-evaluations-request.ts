import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationSchema, type Evaluation } from "./evaluation.js";

export type PutEvaluationsRequest = {
  /**
   * The assessments that the Lambda function performs. Each evaluation identifies an Amazon Web
   * Services resource and indicates whether it complies with the Config rule that invokes the
   * Lambda function.
   */
  evaluations?: Evaluation[];
  /**
   * An encrypted token that associates an evaluation with an Config rule. Identifies the rule and
   * the event that triggered the evaluation.
   */
  resultToken: string;
  /**
   * Use this parameter to specify a test run for PutEvaluations. You can verify whether your Lambda
   * function will deliver evaluation results to Config. No updates occur to your existing
   * evaluations, and evaluation results are not sent to Config. When TestMode is true,
   * PutEvaluations doesn't require a valid value for the ResultToken parameter, but the value
   * cannot be null.
   */
  testMode?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEvaluationsRequestSchema: Schema<PutEvaluationsRequest> = s.object<PutEvaluationsRequest>(
  {
    evaluations: s.optional(s.array(s.lazy(() => evaluationSchema))),
    resultToken: s.string(),
    testMode: s.optional(s.boolean()),
    _keysMap: {
      evaluations: "Evaluations",
      resultToken: "ResultToken",
      testMode: "TestMode",
    },
  },
  { additionalProperties: s.json() },
);
