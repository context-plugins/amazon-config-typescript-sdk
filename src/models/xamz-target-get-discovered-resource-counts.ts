import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDiscoveredResourceCounts = {
  StarlingDoveServiceGetDiscoveredResourceCounts: "StarlingDoveService.GetDiscoveredResourceCounts",
} as const;
export type XAmzTargetGetDiscoveredResourceCounts =
  | (typeof XAmzTargetGetDiscoveredResourceCounts)[keyof typeof XAmzTargetGetDiscoveredResourceCounts]
  | (string & {});

export const xAmzTargetGetDiscoveredResourceCountsSchema: EnumSchema<XAmzTargetGetDiscoveredResourceCounts> =
  s.enumOf<XAmzTargetGetDiscoveredResourceCounts>(XAmzTargetGetDiscoveredResourceCounts);
