import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAggregateDiscoveredResourceCounts = {
  StarlingDoveServiceGetAggregateDiscoveredResourceCounts:
    "StarlingDoveService.GetAggregateDiscoveredResourceCounts",
} as const;
export type XAmzTargetGetAggregateDiscoveredResourceCounts =
  | (typeof XAmzTargetGetAggregateDiscoveredResourceCounts)[keyof typeof XAmzTargetGetAggregateDiscoveredResourceCounts]
  | (string & {});

export const xAmzTargetGetAggregateDiscoveredResourceCountsSchema: EnumSchema<XAmzTargetGetAggregateDiscoveredResourceCounts> =
  s.enumOf<XAmzTargetGetAggregateDiscoveredResourceCounts>(XAmzTargetGetAggregateDiscoveredResourceCounts);
