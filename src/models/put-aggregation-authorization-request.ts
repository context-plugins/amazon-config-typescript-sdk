import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutAggregationAuthorizationRequest = {
  /** The 12-digit account ID of the account authorized to aggregate data. */
  authorizedAccountId: string;
  /** The region authorized to collect aggregated data. */
  authorizedAwsRegion: string;
  /** An array of tag object. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAggregationAuthorizationRequestSchema: Schema<PutAggregationAuthorizationRequest> =
  s.object<PutAggregationAuthorizationRequest>(
    {
      authorizedAccountId: s.string(),
      authorizedAwsRegion: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        authorizedAccountId: "AuthorizedAccountId",
        authorizedAwsRegion: "AuthorizedAwsRegion",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
