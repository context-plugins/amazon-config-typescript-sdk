import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchGetResourceConfig = {
  StarlingDoveServiceBatchGetResourceConfig: "StarlingDoveService.BatchGetResourceConfig",
} as const;
export type XAmzTargetBatchGetResourceConfig =
  | (typeof XAmzTargetBatchGetResourceConfig)[keyof typeof XAmzTargetBatchGetResourceConfig]
  | (string & {});

export const xAmzTargetBatchGetResourceConfigSchema: EnumSchema<XAmzTargetBatchGetResourceConfig> =
  s.enumOf<XAmzTargetBatchGetResourceConfig>(XAmzTargetBatchGetResourceConfig);
