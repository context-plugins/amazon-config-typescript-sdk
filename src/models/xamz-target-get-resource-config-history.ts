import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetResourceConfigHistory = {
  StarlingDoveServiceGetResourceConfigHistory: "StarlingDoveService.GetResourceConfigHistory",
} as const;
export type XAmzTargetGetResourceConfigHistory =
  | (typeof XAmzTargetGetResourceConfigHistory)[keyof typeof XAmzTargetGetResourceConfigHistory]
  | (string & {});

export const xAmzTargetGetResourceConfigHistorySchema: EnumSchema<XAmzTargetGetResourceConfigHistory> =
  s.enumOf<XAmzTargetGetResourceConfigHistory>(XAmzTargetGetResourceConfigHistory);
