import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteConfigRule = {
  StarlingDoveServiceDeleteConfigRule: "StarlingDoveService.DeleteConfigRule",
} as const;
export type XAmzTargetDeleteConfigRule =
  | (typeof XAmzTargetDeleteConfigRule)[keyof typeof XAmzTargetDeleteConfigRule]
  | (string & {});

export const xAmzTargetDeleteConfigRuleSchema: EnumSchema<XAmzTargetDeleteConfigRule> =
  s.enumOf<XAmzTargetDeleteConfigRule>(XAmzTargetDeleteConfigRule);
