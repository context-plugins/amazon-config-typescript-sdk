import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutEvaluations = {
  StarlingDoveServicePutEvaluations: "StarlingDoveService.PutEvaluations",
} as const;
export type XAmzTargetPutEvaluations =
  | (typeof XAmzTargetPutEvaluations)[keyof typeof XAmzTargetPutEvaluations]
  | (string & {});

export const xAmzTargetPutEvaluationsSchema: EnumSchema<XAmzTargetPutEvaluations> =
  s.enumOf<XAmzTargetPutEvaluations>(XAmzTargetPutEvaluations);
