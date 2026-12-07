import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAggregateConformancePackComplianceSummary = {
  StarlingDoveServiceGetAggregateConformancePackComplianceSummary:
    "StarlingDoveService.GetAggregateConformancePackComplianceSummary",
} as const;
export type XAmzTargetGetAggregateConformancePackComplianceSummary =
  | (typeof XAmzTargetGetAggregateConformancePackComplianceSummary)[keyof typeof XAmzTargetGetAggregateConformancePackComplianceSummary]
  | (string & {});

export const xAmzTargetGetAggregateConformancePackComplianceSummarySchema: EnumSchema<XAmzTargetGetAggregateConformancePackComplianceSummary> =
  s.enumOf<XAmzTargetGetAggregateConformancePackComplianceSummary>(
    XAmzTargetGetAggregateConformancePackComplianceSummary,
  );
