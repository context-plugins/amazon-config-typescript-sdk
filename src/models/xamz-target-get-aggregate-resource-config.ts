import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAggregateResourceConfig = {
  StarlingDoveServiceGetAggregateResourceConfig: "StarlingDoveService.GetAggregateResourceConfig",
} as const;
export type XAmzTargetGetAggregateResourceConfig =
  | (typeof XAmzTargetGetAggregateResourceConfig)[keyof typeof XAmzTargetGetAggregateResourceConfig]
  | (string & {});

export const xAmzTargetGetAggregateResourceConfigSchema: EnumSchema<XAmzTargetGetAggregateResourceConfig> =
  s.enumOf<XAmzTargetGetAggregateResourceConfig>(XAmzTargetGetAggregateResourceConfig);
