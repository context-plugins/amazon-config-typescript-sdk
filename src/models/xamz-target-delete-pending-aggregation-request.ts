import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePendingAggregationRequest = {
  StarlingDoveServiceDeletePendingAggregationRequest: "StarlingDoveService.DeletePendingAggregationRequest",
} as const;
export type XAmzTargetDeletePendingAggregationRequest =
  | (typeof XAmzTargetDeletePendingAggregationRequest)[keyof typeof XAmzTargetDeletePendingAggregationRequest]
  | (string & {});

export const xAmzTargetDeletePendingAggregationRequestSchema: EnumSchema<XAmzTargetDeletePendingAggregationRequest> =
  s.enumOf<XAmzTargetDeletePendingAggregationRequest>(XAmzTargetDeletePendingAggregationRequest);
