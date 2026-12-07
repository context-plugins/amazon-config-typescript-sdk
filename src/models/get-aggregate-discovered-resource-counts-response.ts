import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupedResourceCountSchema, type GroupedResourceCount } from "./grouped-resource-count.js";

export type GetAggregateDiscoveredResourceCountsResponse = {
  /**
   * The total number of resources that are present in an aggregator with the filters that you
   * provide.
   */
  totalDiscoveredResources: number;
  /**
   * The key passed into the request object. If GroupByKey is not provided, the result will be
   * empty.
   */
  groupByKey?: string;
  /** Returns a list of GroupedResourceCount objects. */
  groupedResourceCounts?: GroupedResourceCount[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAggregateDiscoveredResourceCountsResponseSchema: Schema<GetAggregateDiscoveredResourceCountsResponse> =
  s.object<GetAggregateDiscoveredResourceCountsResponse>(
    {
      totalDiscoveredResources: s.int(),
      groupByKey: s.optional(s.string()),
      groupedResourceCounts: s.optional(s.array(s.lazy(() => groupedResourceCountSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        totalDiscoveredResources: "TotalDiscoveredResources",
        groupByKey: "GroupByKey",
        groupedResourceCounts: "GroupedResourceCounts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
