import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartConfigRulesEvaluation = {
  StarlingDoveServiceStartConfigRulesEvaluation: "StarlingDoveService.StartConfigRulesEvaluation",
} as const;
export type XAmzTargetStartConfigRulesEvaluation =
  | (typeof XAmzTargetStartConfigRulesEvaluation)[keyof typeof XAmzTargetStartConfigRulesEvaluation]
  | (string & {});

export const xAmzTargetStartConfigRulesEvaluationSchema: EnumSchema<XAmzTargetStartConfigRulesEvaluation> =
  s.enumOf<XAmzTargetStartConfigRulesEvaluation>(XAmzTargetStartConfigRulesEvaluation);
