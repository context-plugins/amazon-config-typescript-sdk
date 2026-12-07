import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeComplianceByConfigRule = {
  StarlingDoveServiceDescribeComplianceByConfigRule: "StarlingDoveService.DescribeComplianceByConfigRule",
} as const;
export type XAmzTargetDescribeComplianceByConfigRule =
  | (typeof XAmzTargetDescribeComplianceByConfigRule)[keyof typeof XAmzTargetDescribeComplianceByConfigRule]
  | (string & {});

export const xAmzTargetDescribeComplianceByConfigRuleSchema: EnumSchema<XAmzTargetDescribeComplianceByConfigRule> =
  s.enumOf<XAmzTargetDescribeComplianceByConfigRule>(XAmzTargetDescribeComplianceByConfigRule);
