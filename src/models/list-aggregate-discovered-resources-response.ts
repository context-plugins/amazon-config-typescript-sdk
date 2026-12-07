import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateResourceIdentifierSchema,
  type AggregateResourceIdentifier,
} from "./aggregate-resource-identifier.js";

export type ListAggregateDiscoveredResourcesResponse = {
  /** Returns a list of ResourceIdentifiers objects. */
  resourceIdentifiers?: AggregateResourceIdentifier[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAggregateDiscoveredResourcesResponseSchema: Schema<ListAggregateDiscoveredResourcesResponse> =
  s.object<ListAggregateDiscoveredResourcesResponse>(
    {
      resourceIdentifiers: s.optional(s.array(s.lazy(() => aggregateResourceIdentifierSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceIdentifiers: "ResourceIdentifiers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
