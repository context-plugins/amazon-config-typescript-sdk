import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAggregateComplianceByConfigRules = {
  StarlingDoveServiceDescribeAggregateComplianceByConfigRules:
    "StarlingDoveService.DescribeAggregateComplianceByConfigRules",
} as const;
export type XAmzTargetDescribeAggregateComplianceByConfigRules =
  | (typeof XAmzTargetDescribeAggregateComplianceByConfigRules)[keyof typeof XAmzTargetDescribeAggregateComplianceByConfigRules]
  | (string & {});

export const xAmzTargetDescribeAggregateComplianceByConfigRulesSchema: EnumSchema<XAmzTargetDescribeAggregateComplianceByConfigRules> =
  s.enumOf<XAmzTargetDescribeAggregateComplianceByConfigRules>(
    XAmzTargetDescribeAggregateComplianceByConfigRules,
  );
