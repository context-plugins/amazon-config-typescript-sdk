import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationAuthorizationSchema,
  type AggregationAuthorization,
} from "./aggregation-authorization.js";

export type DescribeAggregationAuthorizationsResponse = {
  /** Returns a list of authorizations granted to various aggregator accounts and regions. */
  aggregationAuthorizations?: AggregationAuthorization[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAggregationAuthorizationsResponseSchema: Schema<DescribeAggregationAuthorizationsResponse> =
  s.object<DescribeAggregationAuthorizationsResponse>(
    {
      aggregationAuthorizations: s.optional(s.array(s.lazy(() => aggregationAuthorizationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        aggregationAuthorizations: "AggregationAuthorizations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
