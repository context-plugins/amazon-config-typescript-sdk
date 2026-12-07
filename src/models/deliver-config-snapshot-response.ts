import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeliverConfigSnapshotResponse = {
  /** The ID of the snapshot that is being created. */
  configSnapshotId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliverConfigSnapshotResponseSchema: Schema<DeliverConfigSnapshotResponse> =
  s.object<DeliverConfigSnapshotResponse>(
    {
      configSnapshotId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
