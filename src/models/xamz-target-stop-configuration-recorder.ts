import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopConfigurationRecorder = {
  StarlingDoveServiceStopConfigurationRecorder: "StarlingDoveService.StopConfigurationRecorder",
} as const;
export type XAmzTargetStopConfigurationRecorder =
  | (typeof XAmzTargetStopConfigurationRecorder)[keyof typeof XAmzTargetStopConfigurationRecorder]
  | (string & {});

export const xAmzTargetStopConfigurationRecorderSchema: EnumSchema<XAmzTargetStopConfigurationRecorder> =
  s.enumOf<XAmzTargetStopConfigurationRecorder>(XAmzTargetStopConfigurationRecorder);
