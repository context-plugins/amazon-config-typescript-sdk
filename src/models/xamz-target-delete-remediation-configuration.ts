import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRemediationConfiguration = {
  StarlingDoveServiceDeleteRemediationConfiguration: "StarlingDoveService.DeleteRemediationConfiguration",
} as const;
export type XAmzTargetDeleteRemediationConfiguration =
  | (typeof XAmzTargetDeleteRemediationConfiguration)[keyof typeof XAmzTargetDeleteRemediationConfiguration]
  | (string & {});

export const xAmzTargetDeleteRemediationConfigurationSchema: EnumSchema<XAmzTargetDeleteRemediationConfiguration> =
  s.enumOf<XAmzTargetDeleteRemediationConfiguration>(XAmzTargetDeleteRemediationConfiguration);
