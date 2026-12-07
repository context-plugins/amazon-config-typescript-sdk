import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetComplianceSummaryByConfigRule = {
  StarlingDoveServiceGetComplianceSummaryByConfigRule: "StarlingDoveService.GetComplianceSummaryByConfigRule",
} as const;
export type XAmzTargetGetComplianceSummaryByConfigRule =
  | (typeof XAmzTargetGetComplianceSummaryByConfigRule)[keyof typeof XAmzTargetGetComplianceSummaryByConfigRule]
  | (string & {});

export const xAmzTargetGetComplianceSummaryByConfigRuleSchema: EnumSchema<XAmzTargetGetComplianceSummaryByConfigRule> =
  s.enumOf<XAmzTargetGetComplianceSummaryByConfigRule>(XAmzTargetGetComplianceSummaryByConfigRule);
