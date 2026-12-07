import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListConformancePackComplianceScores = {
  StarlingDoveServiceListConformancePackComplianceScores:
    "StarlingDoveService.ListConformancePackComplianceScores",
} as const;
export type XAmzTargetListConformancePackComplianceScores =
  | (typeof XAmzTargetListConformancePackComplianceScores)[keyof typeof XAmzTargetListConformancePackComplianceScores]
  | (string & {});

export const xAmzTargetListConformancePackComplianceScoresSchema: EnumSchema<XAmzTargetListConformancePackComplianceScores> =
  s.enumOf<XAmzTargetListConformancePackComplianceScores>(XAmzTargetListConformancePackComplianceScores);
