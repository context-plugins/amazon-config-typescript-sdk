import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDiscoveredResourceCountsRequest = {
  /**
   * The comma-separated list that specifies the resource types that you want Config to return (for
   * example, "AWS::EC2::Instance", "AWS::IAM::User"). If a value for resourceTypes is not
   * specified, Config returns all resource types that Config is recording in the region for your
   * account. If the configuration recorder is turned off, Config returns an empty list of
   * ResourceCount objects. If the configuration recorder is not recording a specific resource type
   * (for example, S3 buckets), that resource type is not returned in the list of ResourceCount
   * objects.
   */
  resourceTypes?: string[];
  /**
   * The maximum number of ResourceCount objects returned on each page. The default is 100. You
   * cannot specify a number greater than 100. If you specify 0, Config uses the default.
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

export const getDiscoveredResourceCountsRequestSchema: Schema<GetDiscoveredResourceCountsRequest> =
  s.object<GetDiscoveredResourceCountsRequest>(
    {
      resourceTypes: s.optional(s.array(s.string())),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
