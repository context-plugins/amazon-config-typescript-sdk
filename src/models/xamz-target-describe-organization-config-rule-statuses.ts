import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeOrganizationConfigRuleStatuses = {
  StarlingDoveServiceDescribeOrganizationConfigRuleStatuses:
    "StarlingDoveService.DescribeOrganizationConfigRuleStatuses",
} as const;
export type XAmzTargetDescribeOrganizationConfigRuleStatuses =
  | (typeof XAmzTargetDescribeOrganizationConfigRuleStatuses)[keyof typeof XAmzTargetDescribeOrganizationConfigRuleStatuses]
  | (string & {});

export const xAmzTargetDescribeOrganizationConfigRuleStatusesSchema: EnumSchema<XAmzTargetDescribeOrganizationConfigRuleStatuses> =
  s.enumOf<XAmzTargetDescribeOrganizationConfigRuleStatuses>(
    XAmzTargetDescribeOrganizationConfigRuleStatuses,
  );
