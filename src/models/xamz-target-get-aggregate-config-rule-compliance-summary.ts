import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAggregateConfigRuleComplianceSummary = {
  StarlingDoveServiceGetAggregateConfigRuleComplianceSummary:
    "StarlingDoveService.GetAggregateConfigRuleComplianceSummary",
} as const;
export type XAmzTargetGetAggregateConfigRuleComplianceSummary =
  | (typeof XAmzTargetGetAggregateConfigRuleComplianceSummary)[keyof typeof XAmzTargetGetAggregateConfigRuleComplianceSummary]
  | (string & {});

export const xAmzTargetGetAggregateConfigRuleComplianceSummarySchema: EnumSchema<XAmzTargetGetAggregateConfigRuleComplianceSummary> =
  s.enumOf<XAmzTargetGetAggregateConfigRuleComplianceSummary>(
    XAmzTargetGetAggregateConfigRuleComplianceSummary,
  );
