import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConfigurationRecorderStatus = {
  StarlingDoveServiceDescribeConfigurationRecorderStatus:
    "StarlingDoveService.DescribeConfigurationRecorderStatus",
} as const;
export type XAmzTargetDescribeConfigurationRecorderStatus =
  | (typeof XAmzTargetDescribeConfigurationRecorderStatus)[keyof typeof XAmzTargetDescribeConfigurationRecorderStatus]
  | (string & {});

export const xAmzTargetDescribeConfigurationRecorderStatusSchema: EnumSchema<XAmzTargetDescribeConfigurationRecorderStatus> =
  s.enumOf<XAmzTargetDescribeConfigurationRecorderStatus>(XAmzTargetDescribeConfigurationRecorderStatus);
