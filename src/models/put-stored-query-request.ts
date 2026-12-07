import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storedQuerySchema, type StoredQuery } from "./stored-query.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutStoredQueryRequest = {
  storedQuery: StoredQuery;
  /** A list of Tags object. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putStoredQueryRequestSchema: Schema<PutStoredQueryRequest> = s.object<PutStoredQueryRequest>(
  {
    storedQuery: storedQuerySchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      storedQuery: "StoredQuery",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
