import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCustomRulePolicy = {
  StarlingDoveServiceGetCustomRulePolicy: "StarlingDoveService.GetCustomRulePolicy",
} as const;
export type XAmzTargetGetCustomRulePolicy =
  | (typeof XAmzTargetGetCustomRulePolicy)[keyof typeof XAmzTargetGetCustomRulePolicy]
  | (string & {});

export const xAmzTargetGetCustomRulePolicySchema: EnumSchema<XAmzTargetGetCustomRulePolicy> =
  s.enumOf<XAmzTargetGetCustomRulePolicy>(XAmzTargetGetCustomRulePolicy);
