import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteResourceConfig = {
  StarlingDoveServiceDeleteResourceConfig: "StarlingDoveService.DeleteResourceConfig",
} as const;
export type XAmzTargetDeleteResourceConfig =
  | (typeof XAmzTargetDeleteResourceConfig)[keyof typeof XAmzTargetDeleteResourceConfig]
  | (string & {});

export const xAmzTargetDeleteResourceConfigSchema: EnumSchema<XAmzTargetDeleteResourceConfig> =
  s.enumOf<XAmzTargetDeleteResourceConfig>(XAmzTargetDeleteResourceConfig);
