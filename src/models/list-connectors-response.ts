import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorSummarySchema, type ConnectorSummary } from "./connector-summary.js";

export type ListConnectorsResponse = {
  /** A list of ConnectorSummary objects. */
  connectorSummaries: ConnectorSummary[];
  /**
   * The NextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectorsResponseSchema: Schema<ListConnectorsResponse> = s.object<ListConnectorsResponse>(
  {
    connectorSummaries: s.array(s.lazy(() => connectorSummarySchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      connectorSummaries: "ConnectorSummaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
