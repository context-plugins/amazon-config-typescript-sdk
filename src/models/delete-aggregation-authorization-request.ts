import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAggregationAuthorizationRequest = {
  /** The 12-digit account ID of the account authorized to aggregate data. */
  authorizedAccountId: string;
  /** The region authorized to collect aggregated data. */
  authorizedAwsRegion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAggregationAuthorizationRequestSchema: Schema<DeleteAggregationAuthorizationRequest> =
  s.object<DeleteAggregationAuthorizationRequest>(
    {
      authorizedAccountId: s.string(),
      authorizedAwsRegion: s.string(),
      _keysMap: {
        authorizedAccountId: "AuthorizedAccountId",
        authorizedAwsRegion: "AuthorizedAwsRegion",
      },
    },
    { additionalProperties: s.json() },
  );
