import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdentifierSchema, type ResourceIdentifier } from "./resource-identifier.js";

export type ListDiscoveredResourcesResponse = {
  /**
   * The details that identify a resource that is discovered by Config, including the resource type,
   * ID, and (if available) the custom resource name.
   */
  resourceIdentifiers?: ResourceIdentifier[];
  /**
   * The string that you use in a subsequent request to get the next page of results in a paginated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDiscoveredResourcesResponseSchema: Schema<ListDiscoveredResourcesResponse> =
  s.object<ListDiscoveredResourcesResponse>(
    {
      resourceIdentifiers: s.optional(s.array(s.lazy(() => resourceIdentifierSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
