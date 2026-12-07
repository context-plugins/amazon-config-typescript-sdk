import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder = {
  StarlingDoveServicePutThirdPartyServiceLinkedConfigurationRecorder:
    "StarlingDoveService.PutThirdPartyServiceLinkedConfigurationRecorder",
} as const;
export type XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder =
  | (typeof XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder)[keyof typeof XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder]
  | (string & {});

export const xAmzTargetPutThirdPartyServiceLinkedConfigurationRecorderSchema: EnumSchema<XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder> =
  s.enumOf<XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder>(
    XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder,
  );
