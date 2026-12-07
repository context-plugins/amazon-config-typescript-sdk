import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupByKeyGetAggregateDiscoveredResourceCountsRequestSchema,
  type GroupByKeyGetAggregateDiscoveredResourceCountsRequest,
} from "./group-by-key-get-aggregate-discovered-resource-counts-request.js";
import { resourceCountFiltersSchema, type ResourceCountFilters } from "./resource-count-filters.js";

export type GetAggregateDiscoveredResourceCountsRequest = {
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  filters?: ResourceCountFilters;
  /** The key to group the resource counts. */
  groupByKey?: GroupByKeyGetAggregateDiscoveredResourceCountsRequest;
  /**
   * The maximum number of GroupedResourceCount objects returned on each page. The default is 1000.
   * You cannot specify a number greater than 1000. If you specify 0, Config uses the default.
   */
  limit?: number;
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAggregateDiscoveredResourceCountsRequestSchema: Schema<GetAggregateDiscoveredResourceCountsRequest> =
  s.object<GetAggregateDiscoveredResourceCountsRequest>(
    {
      configurationAggregatorName: s.string(),
      filters: s.optional(s.lazy(() => resourceCountFiltersSchema)),
      groupByKey: s.optional(s.lazy(() => groupByKeyGetAggregateDiscoveredResourceCountsRequestSchema)),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configurationAggregatorName: "ConfigurationAggregatorName",
        filters: "Filters",
        groupByKey: "GroupByKey",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
