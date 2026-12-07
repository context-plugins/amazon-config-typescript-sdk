import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetOrganizationConfigRuleDetailedStatus = {
  StarlingDoveServiceGetOrganizationConfigRuleDetailedStatus:
    "StarlingDoveService.GetOrganizationConfigRuleDetailedStatus",
} as const;
export type XAmzTargetGetOrganizationConfigRuleDetailedStatus =
  | (typeof XAmzTargetGetOrganizationConfigRuleDetailedStatus)[keyof typeof XAmzTargetGetOrganizationConfigRuleDetailedStatus]
  | (string & {});

export const xAmzTargetGetOrganizationConfigRuleDetailedStatusSchema: EnumSchema<XAmzTargetGetOrganizationConfigRuleDetailedStatus> =
  s.enumOf<XAmzTargetGetOrganizationConfigRuleDetailedStatus>(
    XAmzTargetGetOrganizationConfigRuleDetailedStatus,
  );
