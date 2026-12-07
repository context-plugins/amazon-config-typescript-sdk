import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AggregationAuthorization = {
  /** The Amazon Resource Name (ARN) of the aggregation object. */
  aggregationAuthorizationArn?: string;
  /** The 12-digit account ID of the account authorized to aggregate data. */
  authorizedAccountId?: string;
  /** The region authorized to collect aggregated data. */
  authorizedAwsRegion?: string;
  /** The time stamp when the aggregation authorization was created. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregationAuthorizationSchema: Schema<AggregationAuthorization> =
  s.object<AggregationAuthorization>(
    {
      aggregationAuthorizationArn: s.optional(s.string()),
      authorizedAccountId: s.optional(s.string()),
      authorizedAwsRegion: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      _keysMap: {
        aggregationAuthorizationArn: "AggregationAuthorizationArn",
        authorizedAccountId: "AuthorizedAccountId",
        authorizedAwsRegion: "AuthorizedAwsRegion",
        creationTime: "CreationTime",
      },
    },
    { additionalProperties: s.json() },
  );
