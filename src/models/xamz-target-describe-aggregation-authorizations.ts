import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAggregationAuthorizations = {
  StarlingDoveServiceDescribeAggregationAuthorizations:
    "StarlingDoveService.DescribeAggregationAuthorizations",
} as const;
export type XAmzTargetDescribeAggregationAuthorizations =
  | (typeof XAmzTargetDescribeAggregationAuthorizations)[keyof typeof XAmzTargetDescribeAggregationAuthorizations]
  | (string & {});

export const xAmzTargetDescribeAggregationAuthorizationsSchema: EnumSchema<XAmzTargetDescribeAggregationAuthorizations> =
  s.enumOf<XAmzTargetDescribeAggregationAuthorizations>(XAmzTargetDescribeAggregationAuthorizations);
