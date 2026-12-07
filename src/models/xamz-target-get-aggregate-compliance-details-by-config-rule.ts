import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAggregateComplianceDetailsByConfigRule = {
  StarlingDoveServiceGetAggregateComplianceDetailsByConfigRule:
    "StarlingDoveService.GetAggregateComplianceDetailsByConfigRule",
} as const;
export type XAmzTargetGetAggregateComplianceDetailsByConfigRule =
  | (typeof XAmzTargetGetAggregateComplianceDetailsByConfigRule)[keyof typeof XAmzTargetGetAggregateComplianceDetailsByConfigRule]
  | (string & {});

export const xAmzTargetGetAggregateComplianceDetailsByConfigRuleSchema: EnumSchema<XAmzTargetGetAggregateComplianceDetailsByConfigRule> =
  s.enumOf<XAmzTargetGetAggregateComplianceDetailsByConfigRule>(
    XAmzTargetGetAggregateComplianceDetailsByConfigRule,
  );
