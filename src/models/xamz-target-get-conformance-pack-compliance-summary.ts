import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetConformancePackComplianceSummary = {
  StarlingDoveServiceGetConformancePackComplianceSummary:
    "StarlingDoveService.GetConformancePackComplianceSummary",
} as const;
export type XAmzTargetGetConformancePackComplianceSummary =
  | (typeof XAmzTargetGetConformancePackComplianceSummary)[keyof typeof XAmzTargetGetConformancePackComplianceSummary]
  | (string & {});

export const xAmzTargetGetConformancePackComplianceSummarySchema: EnumSchema<XAmzTargetGetConformancePackComplianceSummary> =
  s.enumOf<XAmzTargetGetConformancePackComplianceSummary>(XAmzTargetGetConformancePackComplianceSummary);
