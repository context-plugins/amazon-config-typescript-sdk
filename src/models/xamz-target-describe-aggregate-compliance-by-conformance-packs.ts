import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAggregateComplianceByConformancePacks = {
  StarlingDoveServiceDescribeAggregateComplianceByConformancePacks:
    "StarlingDoveService.DescribeAggregateComplianceByConformancePacks",
} as const;
export type XAmzTargetDescribeAggregateComplianceByConformancePacks =
  | (typeof XAmzTargetDescribeAggregateComplianceByConformancePacks)[keyof typeof XAmzTargetDescribeAggregateComplianceByConformancePacks]
  | (string & {});

export const xAmzTargetDescribeAggregateComplianceByConformancePacksSchema: EnumSchema<XAmzTargetDescribeAggregateComplianceByConformancePacks> =
  s.enumOf<XAmzTargetDescribeAggregateComplianceByConformancePacks>(
    XAmzTargetDescribeAggregateComplianceByConformancePacks,
  );
