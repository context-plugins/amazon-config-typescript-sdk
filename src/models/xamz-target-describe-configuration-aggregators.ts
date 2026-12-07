import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConfigurationAggregators = {
  StarlingDoveServiceDescribeConfigurationAggregators: "StarlingDoveService.DescribeConfigurationAggregators",
} as const;
export type XAmzTargetDescribeConfigurationAggregators =
  | (typeof XAmzTargetDescribeConfigurationAggregators)[keyof typeof XAmzTargetDescribeConfigurationAggregators]
  | (string & {});

export const xAmzTargetDescribeConfigurationAggregatorsSchema: EnumSchema<XAmzTargetDescribeConfigurationAggregators> =
  s.enumOf<XAmzTargetDescribeConfigurationAggregators>(XAmzTargetDescribeConfigurationAggregators);
