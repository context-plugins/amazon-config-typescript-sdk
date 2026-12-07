import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutExternalEvaluation = {
  StarlingDoveServicePutExternalEvaluation: "StarlingDoveService.PutExternalEvaluation",
} as const;
export type XAmzTargetPutExternalEvaluation =
  | (typeof XAmzTargetPutExternalEvaluation)[keyof typeof XAmzTargetPutExternalEvaluation]
  | (string & {});

export const xAmzTargetPutExternalEvaluationSchema: EnumSchema<XAmzTargetPutExternalEvaluation> =
  s.enumOf<XAmzTargetPutExternalEvaluation>(XAmzTargetPutExternalEvaluation);
