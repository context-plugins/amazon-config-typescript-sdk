import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mode of an evaluation. The valid values are Detective or Proactive. */
export const EvaluationMode = {
  Detective: "DETECTIVE",
  Proactive: "PROACTIVE",
} as const;
export type EvaluationMode = (typeof EvaluationMode)[keyof typeof EvaluationMode] | (string & {});

export const evaluationModeSchema: EnumSchema<EvaluationMode> = s.enumOf<EvaluationMode>(EvaluationMode);
