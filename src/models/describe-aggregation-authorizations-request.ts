import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAggregationAuthorizationsRequest = {
  /**
   * The maximum number of AggregationAuthorizations returned on each page. The default is maximum.
   * If you specify 0, Config uses the default.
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

export const describeAggregationAuthorizationsRequestSchema: Schema<DescribeAggregationAuthorizationsRequest> =
  s.object<DescribeAggregationAuthorizationsRequest>(
    {
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
