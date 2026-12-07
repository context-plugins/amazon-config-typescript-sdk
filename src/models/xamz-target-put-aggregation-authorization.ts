import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAggregationAuthorization = {
  StarlingDoveServicePutAggregationAuthorization: "StarlingDoveService.PutAggregationAuthorization",
} as const;
export type XAmzTargetPutAggregationAuthorization =
  | (typeof XAmzTargetPutAggregationAuthorization)[keyof typeof XAmzTargetPutAggregationAuthorization]
  | (string & {});

export const xAmzTargetPutAggregationAuthorizationSchema: EnumSchema<XAmzTargetPutAggregationAuthorization> =
  s.enumOf<XAmzTargetPutAggregationAuthorization>(XAmzTargetPutAggregationAuthorization);
