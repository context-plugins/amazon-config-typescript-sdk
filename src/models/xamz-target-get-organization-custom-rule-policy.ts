import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetOrganizationCustomRulePolicy = {
  StarlingDoveServiceGetOrganizationCustomRulePolicy: "StarlingDoveService.GetOrganizationCustomRulePolicy",
} as const;
export type XAmzTargetGetOrganizationCustomRulePolicy =
  | (typeof XAmzTargetGetOrganizationCustomRulePolicy)[keyof typeof XAmzTargetGetOrganizationCustomRulePolicy]
  | (string & {});

export const xAmzTargetGetOrganizationCustomRulePolicySchema: EnumSchema<XAmzTargetGetOrganizationCustomRulePolicy> =
  s.enumOf<XAmzTargetGetOrganizationCustomRulePolicy>(XAmzTargetGetOrganizationCustomRulePolicy);
