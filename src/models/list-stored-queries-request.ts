import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListStoredQueriesRequest = {
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** The maximum number of results to be returned with a single call. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStoredQueriesRequestSchema: Schema<ListStoredQueriesRequest> =
  s.object<ListStoredQueriesRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
