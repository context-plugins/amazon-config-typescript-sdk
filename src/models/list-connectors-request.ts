import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorFilterSchema, type ConnectorFilter } from "./connector-filter.js";

export type ListConnectorsRequest = {
  /** The maximum number of results to include in the response. */
  maxResults?: number;
  /**
   * The NextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Filters the results based on a list of ConnectorFilter objects that you specify. */
  filters?: ConnectorFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectorsRequestSchema: Schema<ListConnectorsRequest> = s.object<ListConnectorsRequest>(
  {
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    filters: s.optional(s.array(s.lazy(() => connectorFilterSchema))),
    _keysMap: {
      maxResults: "MaxResults",
      nextToken: "NextToken",
      filters: "Filters",
    },
  },
  { additionalProperties: s.json() },
);
