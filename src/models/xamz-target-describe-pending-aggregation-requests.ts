import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePendingAggregationRequests = {
  StarlingDoveServiceDescribePendingAggregationRequests:
    "StarlingDoveService.DescribePendingAggregationRequests",
} as const;
export type XAmzTargetDescribePendingAggregationRequests =
  | (typeof XAmzTargetDescribePendingAggregationRequests)[keyof typeof XAmzTargetDescribePendingAggregationRequests]
  | (string & {});

export const xAmzTargetDescribePendingAggregationRequestsSchema: EnumSchema<XAmzTargetDescribePendingAggregationRequests> =
  s.enumOf<XAmzTargetDescribePendingAggregationRequests>(XAmzTargetDescribePendingAggregationRequests);
