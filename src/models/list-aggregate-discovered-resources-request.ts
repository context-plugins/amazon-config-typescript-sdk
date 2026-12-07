import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceFiltersSchema, type ResourceFilters } from "./resource-filters.js";
import {
  resourceTypeVariantFbdqpxSchema,
  type ResourceTypeVariantFbdqpx,
} from "./resource-type-variant-fbdqpx.js";

export type ListAggregateDiscoveredResourcesRequest = {
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  /** The type of resources that you want Config to list in the response. */
  resourceType: ResourceTypeVariantFbdqpx;
  filters?: ResourceFilters;
  /**
   * The maximum number of resource identifiers returned on each page. You cannot specify a number
   * greater than 100. If you specify 0, Config uses the default.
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

export const listAggregateDiscoveredResourcesRequestSchema: Schema<ListAggregateDiscoveredResourcesRequest> =
  s.object<ListAggregateDiscoveredResourcesRequest>(
    {
      configurationAggregatorName: s.string(),
      resourceType: resourceTypeVariantFbdqpxSchema,
      filters: s.optional(s.lazy(() => resourceFiltersSchema)),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configurationAggregatorName: "ConfigurationAggregatorName",
        resourceType: "ResourceType",
        filters: "Filters",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
