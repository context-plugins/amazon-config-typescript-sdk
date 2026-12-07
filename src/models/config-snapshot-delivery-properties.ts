import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryFrequencySchema, type DeliveryFrequency } from "./delivery-frequency.js";

export type ConfigSnapshotDeliveryProperties = {
  /** The frequency with which Config delivers configuration snapshots. */
  deliveryFrequency?: DeliveryFrequency;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configSnapshotDeliveryPropertiesSchema: Schema<ConfigSnapshotDeliveryProperties> =
  s.object<ConfigSnapshotDeliveryProperties>(
    {
      deliveryFrequency: s.optional(s.lazy(() => deliveryFrequencySchema)),
    },
    { additionalProperties: s.json() },
  );
