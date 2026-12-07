import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryInfoSchema, type QueryInfo } from "./query-info.js";

export type SelectAggregateResourceConfigResponse = {
  /** Returns the results for the SQL query. */
  results?: string[];
  queryInfo?: QueryInfo;
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selectAggregateResourceConfigResponseSchema: Schema<SelectAggregateResourceConfigResponse> =
  s.object<SelectAggregateResourceConfigResponse>(
    {
      results: s.optional(s.array(s.string())),
      queryInfo: s.optional(s.lazy(() => queryInfoSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        results: "Results",
        queryInfo: "QueryInfo",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
