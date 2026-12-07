import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRetentionConfiguration = {
  StarlingDoveServiceDeleteRetentionConfiguration: "StarlingDoveService.DeleteRetentionConfiguration",
} as const;
export type XAmzTargetDeleteRetentionConfiguration =
  | (typeof XAmzTargetDeleteRetentionConfiguration)[keyof typeof XAmzTargetDeleteRetentionConfiguration]
  | (string & {});

export const xAmzTargetDeleteRetentionConfigurationSchema: EnumSchema<XAmzTargetDeleteRetentionConfiguration> =
  s.enumOf<XAmzTargetDeleteRetentionConfiguration>(XAmzTargetDeleteRetentionConfiguration);
