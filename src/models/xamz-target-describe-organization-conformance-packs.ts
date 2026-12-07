import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeOrganizationConformancePacks = {
  StarlingDoveServiceDescribeOrganizationConformancePacks:
    "StarlingDoveService.DescribeOrganizationConformancePacks",
} as const;
export type XAmzTargetDescribeOrganizationConformancePacks =
  | (typeof XAmzTargetDescribeOrganizationConformancePacks)[keyof typeof XAmzTargetDescribeOrganizationConformancePacks]
  | (string & {});

export const xAmzTargetDescribeOrganizationConformancePacksSchema: EnumSchema<XAmzTargetDescribeOrganizationConformancePacks> =
  s.enumOf<XAmzTargetDescribeOrganizationConformancePacks>(XAmzTargetDescribeOrganizationConformancePacks);
