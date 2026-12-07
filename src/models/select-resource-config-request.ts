import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SelectResourceConfigRequest = {
  /** The SQL query SELECT command. */
  expression: string;
  /** The maximum number of query results returned on each page. */
  limit?: number;
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selectResourceConfigRequestSchema: Schema<SelectResourceConfigRequest> =
  s.object<SelectResourceConfigRequest>(
    {
      expression: s.string(),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        expression: "Expression",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
