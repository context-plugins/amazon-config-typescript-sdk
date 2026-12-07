import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteOrganizationConfigRule = {
  StarlingDoveServiceDeleteOrganizationConfigRule: "StarlingDoveService.DeleteOrganizationConfigRule",
} as const;
export type XAmzTargetDeleteOrganizationConfigRule =
  | (typeof XAmzTargetDeleteOrganizationConfigRule)[keyof typeof XAmzTargetDeleteOrganizationConfigRule]
  | (string & {});

export const xAmzTargetDeleteOrganizationConfigRuleSchema: EnumSchema<XAmzTargetDeleteOrganizationConfigRule> =
  s.enumOf<XAmzTargetDeleteOrganizationConfigRule>(XAmzTargetDeleteOrganizationConfigRule);
