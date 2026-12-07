import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAggregateDiscoveredResources = {
  StarlingDoveServiceListAggregateDiscoveredResources: "StarlingDoveService.ListAggregateDiscoveredResources",
} as const;
export type XAmzTargetListAggregateDiscoveredResources =
  | (typeof XAmzTargetListAggregateDiscoveredResources)[keyof typeof XAmzTargetListAggregateDiscoveredResources]
  | (string & {});

export const xAmzTargetListAggregateDiscoveredResourcesSchema: EnumSchema<XAmzTargetListAggregateDiscoveredResources> =
  s.enumOf<XAmzTargetListAggregateDiscoveredResources>(XAmzTargetListAggregateDiscoveredResources);
