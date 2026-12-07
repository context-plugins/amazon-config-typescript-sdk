import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConfigurationRecorders = {
  StarlingDoveServiceDescribeConfigurationRecorders: "StarlingDoveService.DescribeConfigurationRecorders",
} as const;
export type XAmzTargetDescribeConfigurationRecorders =
  | (typeof XAmzTargetDescribeConfigurationRecorders)[keyof typeof XAmzTargetDescribeConfigurationRecorders]
  | (string & {});

export const xAmzTargetDescribeConfigurationRecordersSchema: EnumSchema<XAmzTargetDescribeConfigurationRecorders> =
  s.enumOf<XAmzTargetDescribeConfigurationRecorders>(XAmzTargetDescribeConfigurationRecorders);
