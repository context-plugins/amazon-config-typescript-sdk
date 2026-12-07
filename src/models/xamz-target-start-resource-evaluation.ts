import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartResourceEvaluation = {
  StarlingDoveServiceStartResourceEvaluation: "StarlingDoveService.StartResourceEvaluation",
} as const;
export type XAmzTargetStartResourceEvaluation =
  | (typeof XAmzTargetStartResourceEvaluation)[keyof typeof XAmzTargetStartResourceEvaluation]
  | (string & {});

export const xAmzTargetStartResourceEvaluationSchema: EnumSchema<XAmzTargetStartResourceEvaluation> =
  s.enumOf<XAmzTargetStartResourceEvaluation>(XAmzTargetStartResourceEvaluation);
