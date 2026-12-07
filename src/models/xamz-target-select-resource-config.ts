import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSelectResourceConfig = {
  StarlingDoveServiceSelectResourceConfig: "StarlingDoveService.SelectResourceConfig",
} as const;
export type XAmzTargetSelectResourceConfig =
  | (typeof XAmzTargetSelectResourceConfig)[keyof typeof XAmzTargetSelectResourceConfig]
  | (string & {});

export const xAmzTargetSelectResourceConfigSchema: EnumSchema<XAmzTargetSelectResourceConfig> =
  s.enumOf<XAmzTargetSelectResourceConfig>(XAmzTargetSelectResourceConfig);
