import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PendingAggregationRequest = {
  /** The 12-digit account ID of the account requesting to aggregate data. */
  requesterAccountId?: string;
  /** The region requesting to aggregate data. */
  requesterAwsRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pendingAggregationRequestSchema: Schema<PendingAggregationRequest> =
  s.object<PendingAggregationRequest>(
    {
      requesterAccountId: s.optional(s.string()),
      requesterAwsRegion: s.optional(s.string()),
      _keysMap: {
        requesterAccountId: "RequesterAccountId",
        requesterAwsRegion: "RequesterAwsRegion",
      },
    },
    { additionalProperties: s.json() },
  );
