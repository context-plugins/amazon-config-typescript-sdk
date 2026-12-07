import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConformancePackStatus = {
  StarlingDoveServiceDescribeConformancePackStatus: "StarlingDoveService.DescribeConformancePackStatus",
} as const;
export type XAmzTargetDescribeConformancePackStatus =
  | (typeof XAmzTargetDescribeConformancePackStatus)[keyof typeof XAmzTargetDescribeConformancePackStatus]
  | (string & {});

export const xAmzTargetDescribeConformancePackStatusSchema: EnumSchema<XAmzTargetDescribeConformancePackStatus> =
  s.enumOf<XAmzTargetDescribeConformancePackStatus>(XAmzTargetDescribeConformancePackStatus);
