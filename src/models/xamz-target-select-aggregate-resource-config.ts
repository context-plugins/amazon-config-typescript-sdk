import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSelectAggregateResourceConfig = {
  StarlingDoveServiceSelectAggregateResourceConfig: "StarlingDoveService.SelectAggregateResourceConfig",
} as const;
export type XAmzTargetSelectAggregateResourceConfig =
  | (typeof XAmzTargetSelectAggregateResourceConfig)[keyof typeof XAmzTargetSelectAggregateResourceConfig]
  | (string & {});

export const xAmzTargetSelectAggregateResourceConfigSchema: EnumSchema<XAmzTargetSelectAggregateResourceConfig> =
  s.enumOf<XAmzTargetSelectAggregateResourceConfig>(XAmzTargetSelectAggregateResourceConfig);
