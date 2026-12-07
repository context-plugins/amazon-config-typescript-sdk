import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeliverConfigSnapshotRequest = {
  /** The name of the delivery channel through which the snapshot is delivered. */
  deliveryChannelName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliverConfigSnapshotRequestSchema: Schema<DeliverConfigSnapshotRequest> =
  s.object<DeliverConfigSnapshotRequest>(
    {
      deliveryChannelName: s.string(),
    },
    { additionalProperties: s.json() },
  );
