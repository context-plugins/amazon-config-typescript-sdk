import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutServiceLinkedConfigurationRecorder = {
  StarlingDoveServicePutServiceLinkedConfigurationRecorder:
    "StarlingDoveService.PutServiceLinkedConfigurationRecorder",
} as const;
export type XAmzTargetPutServiceLinkedConfigurationRecorder =
  | (typeof XAmzTargetPutServiceLinkedConfigurationRecorder)[keyof typeof XAmzTargetPutServiceLinkedConfigurationRecorder]
  | (string & {});

export const xAmzTargetPutServiceLinkedConfigurationRecorderSchema: EnumSchema<XAmzTargetPutServiceLinkedConfigurationRecorder> =
  s.enumOf<XAmzTargetPutServiceLinkedConfigurationRecorder>(XAmzTargetPutServiceLinkedConfigurationRecorder);
