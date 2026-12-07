import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConfigurationAggregatorSourcesStatus = {
  StarlingDoveServiceDescribeConfigurationAggregatorSourcesStatus:
    "StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus",
} as const;
export type XAmzTargetDescribeConfigurationAggregatorSourcesStatus =
  | (typeof XAmzTargetDescribeConfigurationAggregatorSourcesStatus)[keyof typeof XAmzTargetDescribeConfigurationAggregatorSourcesStatus]
  | (string & {});

export const xAmzTargetDescribeConfigurationAggregatorSourcesStatusSchema: EnumSchema<XAmzTargetDescribeConfigurationAggregatorSourcesStatus> =
  s.enumOf<XAmzTargetDescribeConfigurationAggregatorSourcesStatus>(
    XAmzTargetDescribeConfigurationAggregatorSourcesStatus,
  );
