import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteServiceLinkedConfigurationRecorder = {
  StarlingDoveServiceDeleteServiceLinkedConfigurationRecorder:
    "StarlingDoveService.DeleteServiceLinkedConfigurationRecorder",
} as const;
export type XAmzTargetDeleteServiceLinkedConfigurationRecorder =
  | (typeof XAmzTargetDeleteServiceLinkedConfigurationRecorder)[keyof typeof XAmzTargetDeleteServiceLinkedConfigurationRecorder]
  | (string & {});

export const xAmzTargetDeleteServiceLinkedConfigurationRecorderSchema: EnumSchema<XAmzTargetDeleteServiceLinkedConfigurationRecorder> =
  s.enumOf<XAmzTargetDeleteServiceLinkedConfigurationRecorder>(
    XAmzTargetDeleteServiceLinkedConfigurationRecorder,
  );
