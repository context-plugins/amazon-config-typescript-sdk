import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters all resource evaluations results based on an evaluation mode. Currently, DECTECTIVE is
 * not supported as a valid value. Ignore other documentation stating otherwise.
 */
export const EvaluationModeResourceEvaluationFilters = {
  Detective: "DETECTIVE",
  Proactive: "PROACTIVE",
} as const;
export type EvaluationModeResourceEvaluationFilters =
  | (typeof EvaluationModeResourceEvaluationFilters)[keyof typeof EvaluationModeResourceEvaluationFilters]
  | (string & {});

export const evaluationModeResourceEvaluationFiltersSchema: EnumSchema<EvaluationModeResourceEvaluationFilters> =
  s.enumOf<EvaluationModeResourceEvaluationFilters>(EvaluationModeResourceEvaluationFilters);
