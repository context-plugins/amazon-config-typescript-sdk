import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeOrganizationConformancePackStatuses = {
  StarlingDoveServiceDescribeOrganizationConformancePackStatuses:
    "StarlingDoveService.DescribeOrganizationConformancePackStatuses",
} as const;
export type XAmzTargetDescribeOrganizationConformancePackStatuses =
  | (typeof XAmzTargetDescribeOrganizationConformancePackStatuses)[keyof typeof XAmzTargetDescribeOrganizationConformancePackStatuses]
  | (string & {});

export const xAmzTargetDescribeOrganizationConformancePackStatusesSchema: EnumSchema<XAmzTargetDescribeOrganizationConformancePackStatuses> =
  s.enumOf<XAmzTargetDescribeOrganizationConformancePackStatuses>(
    XAmzTargetDescribeOrganizationConformancePackStatuses,
  );
