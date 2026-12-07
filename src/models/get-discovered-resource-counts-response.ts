import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceCountSchema, type ResourceCount } from "./resource-count.js";

export type GetDiscoveredResourceCountsResponse = {
  /**
   * The total number of resources that Config is recording in the region for your account. If you
   * specify resource types in the request, Config returns only the total number of resources for
   * those resource types. Example Config is recording three resource types in the US East (Ohio)
   * Region for your account: 25 EC2 instances, 20 IAM users, and 15 S3 buckets, for a total of 60
   * resources. You make a call to the GetDiscoveredResourceCounts action and specify the resource
   * type, "AWS::EC2::Instances", in the request. Config returns 25 for totalDiscoveredResources.
   */
  totalDiscoveredResources?: number;
  /**
   * The list of ResourceCount objects. Each object is listed in descending order by the number of
   * resources.
   */
  resourceCounts?: ResourceCount[];
  /**
   * The string that you use in a subsequent request to get the next page of results in a paginated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDiscoveredResourceCountsResponseSchema: Schema<GetDiscoveredResourceCountsResponse> =
  s.object<GetDiscoveredResourceCountsResponse>(
    {
      totalDiscoveredResources: s.optional(s.int()),
      resourceCounts: s.optional(s.array(s.lazy(() => resourceCountSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
