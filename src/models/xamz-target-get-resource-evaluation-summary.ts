import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetResourceEvaluationSummary = {
  StarlingDoveServiceGetResourceEvaluationSummary: "StarlingDoveService.GetResourceEvaluationSummary",
} as const;
export type XAmzTargetGetResourceEvaluationSummary =
  | (typeof XAmzTargetGetResourceEvaluationSummary)[keyof typeof XAmzTargetGetResourceEvaluationSummary]
  | (string & {});

export const xAmzTargetGetResourceEvaluationSummarySchema: EnumSchema<XAmzTargetGetResourceEvaluationSummary> =
  s.enumOf<XAmzTargetGetResourceEvaluationSummary>(XAmzTargetGetResourceEvaluationSummary);
