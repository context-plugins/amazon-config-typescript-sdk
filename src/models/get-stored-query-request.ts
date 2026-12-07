import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetStoredQueryRequest = {
  /** The name of the query. */
  queryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStoredQueryRequestSchema: Schema<GetStoredQueryRequest> = s.object<GetStoredQueryRequest>(
  {
    queryName: s.string(),
    _keysMap: {
      queryName: "QueryName",
    },
  },
  { additionalProperties: s.json() },
);
