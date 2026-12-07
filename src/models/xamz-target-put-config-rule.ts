import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutConfigRule = {
  StarlingDoveServicePutConfigRule: "StarlingDoveService.PutConfigRule",
} as const;
export type XAmzTargetPutConfigRule =
  | (typeof XAmzTargetPutConfigRule)[keyof typeof XAmzTargetPutConfigRule]
  | (string & {});

export const xAmzTargetPutConfigRuleSchema: EnumSchema<XAmzTargetPutConfigRule> =
  s.enumOf<XAmzTargetPutConfigRule>(XAmzTargetPutConfigRule);
