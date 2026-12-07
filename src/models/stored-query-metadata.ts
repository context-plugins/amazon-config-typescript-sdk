import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StoredQueryMetadata = {
  /** The ID of the query. */
  queryId: string;
  /**
   * Amazon Resource Name (ARN) of the query. For example,
   * arn:partition:service:region:account-id:resource-type/resource-name/resource-id.
   */
  queryArn: string;
  /** The name of the query. */
  queryName: string;
  /** A unique description for the query. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storedQueryMetadataSchema: Schema<StoredQueryMetadata> = s.object<StoredQueryMetadata>(
  {
    queryId: s.string(),
    queryArn: s.string(),
    queryName: s.string(),
    description: s.optional(s.string()),
    _keysMap: {
      queryId: "QueryId",
      queryArn: "QueryArn",
      queryName: "QueryName",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
