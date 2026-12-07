import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRetentionConfiguration = {
  StarlingDoveServicePutRetentionConfiguration: "StarlingDoveService.PutRetentionConfiguration",
} as const;
export type XAmzTargetPutRetentionConfiguration =
  | (typeof XAmzTargetPutRetentionConfiguration)[keyof typeof XAmzTargetPutRetentionConfiguration]
  | (string & {});

export const xAmzTargetPutRetentionConfigurationSchema: EnumSchema<XAmzTargetPutRetentionConfiguration> =
  s.enumOf<XAmzTargetPutRetentionConfiguration>(XAmzTargetPutRetentionConfiguration);
