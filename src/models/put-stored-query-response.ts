import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutStoredQueryResponse = {
  /**
   * Amazon Resource Name (ARN) of the query. For example,
   * arn:partition:service:region:account-id:resource-type/resource-name/resource-id.
   */
  queryArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putStoredQueryResponseSchema: Schema<PutStoredQueryResponse> = s.object<PutStoredQueryResponse>(
  {
    queryArn: s.optional(s.string()),
    _keysMap: {
      queryArn: "QueryArn",
    },
  },
  { additionalProperties: s.json() },
);
