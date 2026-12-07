import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteStoredQueryRequest = {
  /** The name of the query that you want to delete. */
  queryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteStoredQueryRequestSchema: Schema<DeleteStoredQueryRequest> =
  s.object<DeleteStoredQueryRequest>(
    {
      queryName: s.string(),
      _keysMap: {
        queryName: "QueryName",
      },
    },
    { additionalProperties: s.json() },
  );
