import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteConfigurationRecorder = {
  StarlingDoveServiceDeleteConfigurationRecorder: "StarlingDoveService.DeleteConfigurationRecorder",
} as const;
export type XAmzTargetDeleteConfigurationRecorder =
  | (typeof XAmzTargetDeleteConfigurationRecorder)[keyof typeof XAmzTargetDeleteConfigurationRecorder]
  | (string & {});

export const xAmzTargetDeleteConfigurationRecorderSchema: EnumSchema<XAmzTargetDeleteConfigurationRecorder> =
  s.enumOf<XAmzTargetDeleteConfigurationRecorder>(XAmzTargetDeleteConfigurationRecorder);
