import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetConformancePackComplianceDetails = {
  StarlingDoveServiceGetConformancePackComplianceDetails:
    "StarlingDoveService.GetConformancePackComplianceDetails",
} as const;
export type XAmzTargetGetConformancePackComplianceDetails =
  | (typeof XAmzTargetGetConformancePackComplianceDetails)[keyof typeof XAmzTargetGetConformancePackComplianceDetails]
  | (string & {});

export const xAmzTargetGetConformancePackComplianceDetailsSchema: EnumSchema<XAmzTargetGetConformancePackComplianceDetails> =
  s.enumOf<XAmzTargetGetConformancePackComplianceDetails>(XAmzTargetGetConformancePackComplianceDetails);
