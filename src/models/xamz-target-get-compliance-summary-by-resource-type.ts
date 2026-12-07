import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetComplianceSummaryByResourceType = {
  StarlingDoveServiceGetComplianceSummaryByResourceType:
    "StarlingDoveService.GetComplianceSummaryByResourceType",
} as const;
export type XAmzTargetGetComplianceSummaryByResourceType =
  | (typeof XAmzTargetGetComplianceSummaryByResourceType)[keyof typeof XAmzTargetGetComplianceSummaryByResourceType]
  | (string & {});

export const xAmzTargetGetComplianceSummaryByResourceTypeSchema: EnumSchema<XAmzTargetGetComplianceSummaryByResourceType> =
  s.enumOf<XAmzTargetGetComplianceSummaryByResourceType>(XAmzTargetGetComplianceSummaryByResourceType);
