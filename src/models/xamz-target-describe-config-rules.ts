import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConfigRules = {
  StarlingDoveServiceDescribeConfigRules: "StarlingDoveService.DescribeConfigRules",
} as const;
export type XAmzTargetDescribeConfigRules =
  | (typeof XAmzTargetDescribeConfigRules)[keyof typeof XAmzTargetDescribeConfigRules]
  | (string & {});

export const xAmzTargetDescribeConfigRulesSchema: EnumSchema<XAmzTargetDescribeConfigRules> =
  s.enumOf<XAmzTargetDescribeConfigRules>(XAmzTargetDescribeConfigRules);
