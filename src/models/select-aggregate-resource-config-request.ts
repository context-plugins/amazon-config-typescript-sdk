import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SelectAggregateResourceConfigRequest = {
  /** The SQL query SELECT command. */
  expression: string;
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  /** The maximum number of query results returned on each page. */
  limit?: number;
  /**
   * The maximum number of query results returned on each page. Config also allows the Limit request
   * parameter.
   */
  maxResults?: number;
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selectAggregateResourceConfigRequestSchema: Schema<SelectAggregateResourceConfigRequest> =
  s.object<SelectAggregateResourceConfigRequest>(
    {
      expression: s.string(),
      configurationAggregatorName: s.string(),
      limit: s.optional(s.int()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        expression: "Expression",
        configurationAggregatorName: "ConfigurationAggregatorName",
        limit: "Limit",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
