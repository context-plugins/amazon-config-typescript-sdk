import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storedQueryMetadataSchema, type StoredQueryMetadata } from "./stored-query-metadata.js";

export type ListStoredQueriesResponse = {
  /** A list of StoredQueryMetadata objects. */
  storedQueryMetadata?: StoredQueryMetadata[];
  /**
   * If the previous paginated request didn't return all of the remaining results, the response
   * object's NextToken parameter value is set to a token. To retrieve the next set of results, call
   * this operation again and assign that token to the request object's NextToken parameter. If
   * there are no remaining results, the previous response object's NextToken parameter is set to
   * null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStoredQueriesResponseSchema: Schema<ListStoredQueriesResponse> =
  s.object<ListStoredQueriesResponse>(
    {
      storedQueryMetadata: s.optional(s.array(s.lazy(() => storedQueryMetadataSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        storedQueryMetadata: "StoredQueryMetadata",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
