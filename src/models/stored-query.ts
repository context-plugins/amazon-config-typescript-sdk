import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StoredQuery = {
  /** The ID of the query. */
  queryId?: string;
  /**
   * Amazon Resource Name (ARN) of the query. For example,
   * arn:partition:service:region:account-id:resource-type/resource-name/resource-id.
   */
  queryArn?: string;
  /** The name of the query. */
  queryName: string;
  /** A unique description for the query. */
  description?: string;
  /**
   * The expression of the query. For example, SELECT resourceId, resourceType,
   * supplementaryConfiguration.BucketVersioningConfiguration.status WHERE resourceType =
   * 'AWS::S3::Bucket' AND supplementaryConfiguration.BucketVersioningConfiguration.status = 'Off'.
   */
  expression?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storedQuerySchema: Schema<StoredQuery> = s.object<StoredQuery>(
  {
    queryId: s.optional(s.string()),
    queryArn: s.optional(s.string()),
    queryName: s.string(),
    description: s.optional(s.string()),
    expression: s.optional(s.string()),
    _keysMap: {
      queryId: "QueryId",
      queryArn: "QueryArn",
      queryName: "QueryName",
      description: "Description",
      expression: "Expression",
    },
  },
  { additionalProperties: s.json() },
);
