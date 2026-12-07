import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetOrganizationConformancePackDetailedStatus = {
  StarlingDoveServiceGetOrganizationConformancePackDetailedStatus:
    "StarlingDoveService.GetOrganizationConformancePackDetailedStatus",
} as const;
export type XAmzTargetGetOrganizationConformancePackDetailedStatus =
  | (typeof XAmzTargetGetOrganizationConformancePackDetailedStatus)[keyof typeof XAmzTargetGetOrganizationConformancePackDetailedStatus]
  | (string & {});

export const xAmzTargetGetOrganizationConformancePackDetailedStatusSchema: EnumSchema<XAmzTargetGetOrganizationConformancePackDetailedStatus> =
  s.enumOf<XAmzTargetGetOrganizationConformancePackDetailedStatus>(
    XAmzTargetGetOrganizationConformancePackDetailedStatus,
  );
