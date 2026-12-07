import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRetentionConfigurations = {
  StarlingDoveServiceDescribeRetentionConfigurations: "StarlingDoveService.DescribeRetentionConfigurations",
} as const;
export type XAmzTargetDescribeRetentionConfigurations =
  | (typeof XAmzTargetDescribeRetentionConfigurations)[keyof typeof XAmzTargetDescribeRetentionConfigurations]
  | (string & {});

export const xAmzTargetDescribeRetentionConfigurationsSchema: EnumSchema<XAmzTargetDescribeRetentionConfigurations> =
  s.enumOf<XAmzTargetDescribeRetentionConfigurations>(XAmzTargetDescribeRetentionConfigurations);
