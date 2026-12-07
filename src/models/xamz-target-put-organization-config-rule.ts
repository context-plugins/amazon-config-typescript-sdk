import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutOrganizationConfigRule = {
  StarlingDoveServicePutOrganizationConfigRule: "StarlingDoveService.PutOrganizationConfigRule",
} as const;
export type XAmzTargetPutOrganizationConfigRule =
  | (typeof XAmzTargetPutOrganizationConfigRule)[keyof typeof XAmzTargetPutOrganizationConfigRule]
  | (string & {});

export const xAmzTargetPutOrganizationConfigRuleSchema: EnumSchema<XAmzTargetPutOrganizationConfigRule> =
  s.enumOf<XAmzTargetPutOrganizationConfigRule>(XAmzTargetPutOrganizationConfigRule);
