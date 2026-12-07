import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConformancePackCompliance = {
  StarlingDoveServiceDescribeConformancePackCompliance:
    "StarlingDoveService.DescribeConformancePackCompliance",
} as const;
export type XAmzTargetDescribeConformancePackCompliance =
  | (typeof XAmzTargetDescribeConformancePackCompliance)[keyof typeof XAmzTargetDescribeConformancePackCompliance]
  | (string & {});

export const xAmzTargetDescribeConformancePackComplianceSchema: EnumSchema<XAmzTargetDescribeConformancePackCompliance> =
  s.enumOf<XAmzTargetDescribeConformancePackCompliance>(XAmzTargetDescribeConformancePackCompliance);
