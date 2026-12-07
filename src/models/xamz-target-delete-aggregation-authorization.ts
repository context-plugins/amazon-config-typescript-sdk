import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAggregationAuthorization = {
  StarlingDoveServiceDeleteAggregationAuthorization: "StarlingDoveService.DeleteAggregationAuthorization",
} as const;
export type XAmzTargetDeleteAggregationAuthorization =
  | (typeof XAmzTargetDeleteAggregationAuthorization)[keyof typeof XAmzTargetDeleteAggregationAuthorization]
  | (string & {});

export const xAmzTargetDeleteAggregationAuthorizationSchema: EnumSchema<XAmzTargetDeleteAggregationAuthorization> =
  s.enumOf<XAmzTargetDeleteAggregationAuthorization>(XAmzTargetDeleteAggregationAuthorization);
