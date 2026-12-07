import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteConfigurationAggregator = {
  StarlingDoveServiceDeleteConfigurationAggregator: "StarlingDoveService.DeleteConfigurationAggregator",
} as const;
export type XAmzTargetDeleteConfigurationAggregator =
  | (typeof XAmzTargetDeleteConfigurationAggregator)[keyof typeof XAmzTargetDeleteConfigurationAggregator]
  | (string & {});

export const xAmzTargetDeleteConfigurationAggregatorSchema: EnumSchema<XAmzTargetDeleteConfigurationAggregator> =
  s.enumOf<XAmzTargetDeleteConfigurationAggregator>(XAmzTargetDeleteConfigurationAggregator);
