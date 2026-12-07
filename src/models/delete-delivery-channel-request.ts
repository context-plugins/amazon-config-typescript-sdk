import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDeliveryChannelRequest = {
  /** The name of the delivery channel that you want to delete. */
  deliveryChannelName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDeliveryChannelRequestSchema: Schema<DeleteDeliveryChannelRequest> =
  s.object<DeleteDeliveryChannelRequest>(
    {
      deliveryChannelName: s.string(),
      _keysMap: {
        deliveryChannelName: "DeliveryChannelName",
      },
    },
    { additionalProperties: s.json() },
  );
