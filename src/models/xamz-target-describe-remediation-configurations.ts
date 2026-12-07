import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRemediationConfigurations = {
  StarlingDoveServiceDescribeRemediationConfigurations:
    "StarlingDoveService.DescribeRemediationConfigurations",
} as const;
export type XAmzTargetDescribeRemediationConfigurations =
  | (typeof XAmzTargetDescribeRemediationConfigurations)[keyof typeof XAmzTargetDescribeRemediationConfigurations]
  | (string & {});

export const xAmzTargetDescribeRemediationConfigurationsSchema: EnumSchema<XAmzTargetDescribeRemediationConfigurations> =
  s.enumOf<XAmzTargetDescribeRemediationConfigurations>(XAmzTargetDescribeRemediationConfigurations);
