import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether you can get Evaluations for the Config rule. You can get Evaluations for the
 * Amazon Web Services Config rule if this value is EXTERNAL. You cannot get Evaluations for the
 * Amazon Web Services Config rule if this value is INTERNAL.
 */
export const RuleEvaluationVisibility = {
  External: "EXTERNAL",
  Internal: "INTERNAL",
} as const;
export type RuleEvaluationVisibility =
  | (typeof RuleEvaluationVisibility)[keyof typeof RuleEvaluationVisibility]
  | (string & {});

export const ruleEvaluationVisibilitySchema: EnumSchema<RuleEvaluationVisibility> =
  s.enumOf<RuleEvaluationVisibility>(RuleEvaluationVisibility);
