import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListResourceEvaluations = {
  StarlingDoveServiceListResourceEvaluations: "StarlingDoveService.ListResourceEvaluations",
} as const;
export type XAmzTargetListResourceEvaluations =
  | (typeof XAmzTargetListResourceEvaluations)[keyof typeof XAmzTargetListResourceEvaluations]
  | (string & {});

export const xAmzTargetListResourceEvaluationsSchema: EnumSchema<XAmzTargetListResourceEvaluations> =
  s.enumOf<XAmzTargetListResourceEvaluations>(XAmzTargetListResourceEvaluations);
