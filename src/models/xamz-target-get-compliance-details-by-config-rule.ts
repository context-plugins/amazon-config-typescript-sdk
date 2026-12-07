import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetComplianceDetailsByConfigRule = {
  StarlingDoveServiceGetComplianceDetailsByConfigRule: "StarlingDoveService.GetComplianceDetailsByConfigRule",
} as const;
export type XAmzTargetGetComplianceDetailsByConfigRule =
  | (typeof XAmzTargetGetComplianceDetailsByConfigRule)[keyof typeof XAmzTargetGetComplianceDetailsByConfigRule]
  | (string & {});

export const xAmzTargetGetComplianceDetailsByConfigRuleSchema: EnumSchema<XAmzTargetGetComplianceDetailsByConfigRule> =
  s.enumOf<XAmzTargetGetComplianceDetailsByConfigRule>(XAmzTargetGetComplianceDetailsByConfigRule);
