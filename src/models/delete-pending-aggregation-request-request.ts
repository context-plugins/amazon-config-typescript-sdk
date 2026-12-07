import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePendingAggregationRequestRequest = {
  /** The 12-digit account ID of the account requesting to aggregate data. */
  requesterAccountId: string;
  /** The region requesting to aggregate data. */
  requesterAwsRegion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePendingAggregationRequestRequestSchema: Schema<DeletePendingAggregationRequestRequest> =
  s.object<DeletePendingAggregationRequestRequest>(
    {
      requesterAccountId: s.string(),
      requesterAwsRegion: s.string(),
      _keysMap: {
        requesterAccountId: "RequesterAccountId",
        requesterAwsRegion: "RequesterAwsRegion",
      },
    },
    { additionalProperties: s.json() },
  );
