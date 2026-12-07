import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeVariantFbdqpxSchema,
  type ResourceTypeVariantFbdqpx,
} from "./resource-type-variant-fbdqpx.js";

export type ListDiscoveredResourcesRequest = {
  /** The type of resources that you want Config to list in the response. */
  resourceType: ResourceTypeVariantFbdqpx;
  /**
   * The IDs of only those resources that you want Config to list in the response. If you do not
   * specify this parameter, Config lists all resources of the specified type that it has
   * discovered. You can list a minimum of 1 resourceID and a maximum of 20 resourceIds.
   */
  resourceIds?: string[];
  /**
   * The custom name of only those resources that you want Config to list in the response. If you do
   * not specify this parameter, Config lists all resources of the specified type that it has
   * discovered.
   */
  resourceName?: string;
  /**
   * The maximum number of resource identifiers returned on each page. The default is 100. You
   * cannot specify a number greater than 100. If you specify 0, Config uses the default.
   */
  limit?: number;
  /**
   * Specifies whether Config includes deleted resources in the results. By default, deleted
   * resources are not included.
   */
  includeDeletedResources?: boolean;
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDiscoveredResourcesRequestSchema: Schema<ListDiscoveredResourcesRequest> =
  s.object<ListDiscoveredResourcesRequest>(
    {
      resourceType: resourceTypeVariantFbdqpxSchema,
      resourceIds: s.optional(s.array(s.string())),
      resourceName: s.optional(s.string()),
      limit: s.optional(s.int()),
      includeDeletedResources: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
