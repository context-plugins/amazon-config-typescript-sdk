import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConfigRuleEvaluationStatus = {
  StarlingDoveServiceDescribeConfigRuleEvaluationStatus:
    "StarlingDoveService.DescribeConfigRuleEvaluationStatus",
} as const;
export type XAmzTargetDescribeConfigRuleEvaluationStatus =
  | (typeof XAmzTargetDescribeConfigRuleEvaluationStatus)[keyof typeof XAmzTargetDescribeConfigRuleEvaluationStatus]
  | (string & {});

export const xAmzTargetDescribeConfigRuleEvaluationStatusSchema: EnumSchema<XAmzTargetDescribeConfigRuleEvaluationStatus> =
  s.enumOf<XAmzTargetDescribeConfigRuleEvaluationStatus>(XAmzTargetDescribeConfigRuleEvaluationStatus);
