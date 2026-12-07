import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pendingAggregationRequestSchema,
  type PendingAggregationRequest,
} from "./pending-aggregation-request.js";

export type DescribePendingAggregationRequestsResponse = {
  /** Returns a PendingAggregationRequests object. */
  pendingAggregationRequests?: PendingAggregationRequest[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePendingAggregationRequestsResponseSchema: Schema<DescribePendingAggregationRequestsResponse> =
  s.object<DescribePendingAggregationRequestsResponse>(
    {
      pendingAggregationRequests: s.optional(s.array(s.lazy(() => pendingAggregationRequestSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        pendingAggregationRequests: "PendingAggregationRequests",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
