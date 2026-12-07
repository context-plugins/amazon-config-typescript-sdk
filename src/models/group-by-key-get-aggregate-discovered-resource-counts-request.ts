import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The key to group the resource counts. */
export const GroupByKeyGetAggregateDiscoveredResourceCountsRequest = {
  ResourceType: "RESOURCE_TYPE",
  AccountId: "ACCOUNT_ID",
  AwsRegion: "AWS_REGION",
} as const;
export type GroupByKeyGetAggregateDiscoveredResourceCountsRequest =
  | (typeof GroupByKeyGetAggregateDiscoveredResourceCountsRequest)[keyof typeof GroupByKeyGetAggregateDiscoveredResourceCountsRequest]
  | (string & {});

export const groupByKeyGetAggregateDiscoveredResourceCountsRequestSchema: EnumSchema<GroupByKeyGetAggregateDiscoveredResourceCountsRequest> =
  s.enumOf<GroupByKeyGetAggregateDiscoveredResourceCountsRequest>(
    GroupByKeyGetAggregateDiscoveredResourceCountsRequest,
  );
