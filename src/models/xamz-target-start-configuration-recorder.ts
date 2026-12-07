import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartConfigurationRecorder = {
  StarlingDoveServiceStartConfigurationRecorder: "StarlingDoveService.StartConfigurationRecorder",
} as const;
export type XAmzTargetStartConfigurationRecorder =
  | (typeof XAmzTargetStartConfigurationRecorder)[keyof typeof XAmzTargetStartConfigurationRecorder]
  | (string & {});

export const xAmzTargetStartConfigurationRecorderSchema: EnumSchema<XAmzTargetStartConfigurationRecorder> =
  s.enumOf<XAmzTargetStartConfigurationRecorder>(XAmzTargetStartConfigurationRecorder);
