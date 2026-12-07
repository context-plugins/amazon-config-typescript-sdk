import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutResourceConfig = {
  StarlingDoveServicePutResourceConfig: "StarlingDoveService.PutResourceConfig",
} as const;
export type XAmzTargetPutResourceConfig =
  | (typeof XAmzTargetPutResourceConfig)[keyof typeof XAmzTargetPutResourceConfig]
  | (string & {});

export const xAmzTargetPutResourceConfigSchema: EnumSchema<XAmzTargetPutResourceConfig> =
  s.enumOf<XAmzTargetPutResourceConfig>(XAmzTargetPutResourceConfig);
