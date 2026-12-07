import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConformancePacks = {
  StarlingDoveServiceDescribeConformancePacks: "StarlingDoveService.DescribeConformancePacks",
} as const;
export type XAmzTargetDescribeConformancePacks =
  | (typeof XAmzTargetDescribeConformancePacks)[keyof typeof XAmzTargetDescribeConformancePacks]
  | (string & {});

export const xAmzTargetDescribeConformancePacksSchema: EnumSchema<XAmzTargetDescribeConformancePacks> =
  s.enumOf<XAmzTargetDescribeConformancePacks>(XAmzTargetDescribeConformancePacks);
