import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. The
   * following resources are supported: ConfigurationRecorder ConfigRule OrganizationConfigRule
   * ConformancePack OrganizationConformancePack ConfigurationAggregator AggregationAuthorization
   * StoredQuery Connector
   */
  resourceArn: string;
  /**
   * The maximum number of tags returned on each page. The limit maximum is 50. You cannot specify a
   * number greater than 50. If you specify 0, Config uses the default.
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

export const listTagsForResourceRequestSchema: Schema<ListTagsForResourceRequest> =
  s.object<ListTagsForResourceRequest>(
    {
      resourceArn: s.string(),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
