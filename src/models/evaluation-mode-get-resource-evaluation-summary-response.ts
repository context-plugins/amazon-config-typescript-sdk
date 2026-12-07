import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Lists results of the mode that you requested to retrieve the resource evaluation summary. The
 * valid values are Detective or Proactive.
 */
export const EvaluationModeGetResourceEvaluationSummaryResponse = {
  Detective: "DETECTIVE",
  Proactive: "PROACTIVE",
} as const;
export type EvaluationModeGetResourceEvaluationSummaryResponse =
  | (typeof EvaluationModeGetResourceEvaluationSummaryResponse)[keyof typeof EvaluationModeGetResourceEvaluationSummaryResponse]
  | (string & {});

export const evaluationModeGetResourceEvaluationSummaryResponseSchema: EnumSchema<EvaluationModeGetResourceEvaluationSummaryResponse> =
  s.enumOf<EvaluationModeGetResourceEvaluationSummaryResponse>(
    EvaluationModeGetResourceEvaluationSummaryResponse,
  );
