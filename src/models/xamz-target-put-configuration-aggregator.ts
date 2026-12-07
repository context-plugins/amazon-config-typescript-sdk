import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutConfigurationAggregator = {
  StarlingDoveServicePutConfigurationAggregator: "StarlingDoveService.PutConfigurationAggregator",
} as const;
export type XAmzTargetPutConfigurationAggregator =
  | (typeof XAmzTargetPutConfigurationAggregator)[keyof typeof XAmzTargetPutConfigurationAggregator]
  | (string & {});

export const xAmzTargetPutConfigurationAggregatorSchema: EnumSchema<XAmzTargetPutConfigurationAggregator> =
  s.enumOf<XAmzTargetPutConfigurationAggregator>(XAmzTargetPutConfigurationAggregator);
