import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storedQuerySchema, type StoredQuery } from "./stored-query.js";

export type GetStoredQueryResponse = {
  storedQuery?: StoredQuery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStoredQueryResponseSchema: Schema<GetStoredQueryResponse> = s.object<GetStoredQueryResponse>(
  {
    storedQuery: s.optional(s.lazy(() => storedQuerySchema)),
    _keysMap: {
      storedQuery: "StoredQuery",
    },
  },
  { additionalProperties: s.json() },
);
