import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutConfigurationRecorder = {
  StarlingDoveServicePutConfigurationRecorder: "StarlingDoveService.PutConfigurationRecorder",
} as const;
export type XAmzTargetPutConfigurationRecorder =
  | (typeof XAmzTargetPutConfigurationRecorder)[keyof typeof XAmzTargetPutConfigurationRecorder]
  | (string & {});

export const xAmzTargetPutConfigurationRecorderSchema: EnumSchema<XAmzTargetPutConfigurationRecorder> =
  s.enumOf<XAmzTargetPutConfigurationRecorder>(XAmzTargetPutConfigurationRecorder);
