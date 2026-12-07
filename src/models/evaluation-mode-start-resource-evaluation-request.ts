import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mode of an evaluation. The only valid value for this API is PROACTIVE. */
export const EvaluationModeStartResourceEvaluationRequest = {
  Detective: "DETECTIVE",
  Proactive: "PROACTIVE",
} as const;
export type EvaluationModeStartResourceEvaluationRequest =
  | (typeof EvaluationModeStartResourceEvaluationRequest)[keyof typeof EvaluationModeStartResourceEvaluationRequest]
  | (string & {});

export const evaluationModeStartResourceEvaluationRequestSchema: EnumSchema<EvaluationModeStartResourceEvaluationRequest> =
  s.enumOf<EvaluationModeStartResourceEvaluationRequest>(EvaluationModeStartResourceEvaluationRequest);
