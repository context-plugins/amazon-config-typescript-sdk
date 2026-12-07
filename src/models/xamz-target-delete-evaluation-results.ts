import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteEvaluationResults = {
  StarlingDoveServiceDeleteEvaluationResults: "StarlingDoveService.DeleteEvaluationResults",
} as const;
export type XAmzTargetDeleteEvaluationResults =
  | (typeof XAmzTargetDeleteEvaluationResults)[keyof typeof XAmzTargetDeleteEvaluationResults]
  | (string & {});

export const xAmzTargetDeleteEvaluationResultsSchema: EnumSchema<XAmzTargetDeleteEvaluationResults> =
  s.enumOf<XAmzTargetDeleteEvaluationResults>(XAmzTargetDeleteEvaluationResults);
