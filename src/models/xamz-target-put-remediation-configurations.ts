import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRemediationConfigurations = {
  StarlingDoveServicePutRemediationConfigurations: "StarlingDoveService.PutRemediationConfigurations",
} as const;
export type XAmzTargetPutRemediationConfigurations =
  | (typeof XAmzTargetPutRemediationConfigurations)[keyof typeof XAmzTargetPutRemediationConfigurations]
  | (string & {});

export const xAmzTargetPutRemediationConfigurationsSchema: EnumSchema<XAmzTargetPutRemediationConfigurations> =
  s.enumOf<XAmzTargetPutRemediationConfigurations>(XAmzTargetPutRemediationConfigurations);
