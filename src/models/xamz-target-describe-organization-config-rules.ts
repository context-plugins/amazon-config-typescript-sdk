import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeOrganizationConfigRules = {
  StarlingDoveServiceDescribeOrganizationConfigRules: "StarlingDoveService.DescribeOrganizationConfigRules",
} as const;
export type XAmzTargetDescribeOrganizationConfigRules =
  | (typeof XAmzTargetDescribeOrganizationConfigRules)[keyof typeof XAmzTargetDescribeOrganizationConfigRules]
  | (string & {});

export const xAmzTargetDescribeOrganizationConfigRulesSchema: EnumSchema<XAmzTargetDescribeOrganizationConfigRules> =
  s.enumOf<XAmzTargetDescribeOrganizationConfigRules>(XAmzTargetDescribeOrganizationConfigRules);
