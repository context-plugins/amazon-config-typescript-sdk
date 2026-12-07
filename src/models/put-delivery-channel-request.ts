import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryChannelSchema, type DeliveryChannel } from "./delivery-channel.js";

export type PutDeliveryChannelRequest = {
  deliveryChannel: DeliveryChannel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDeliveryChannelRequestSchema: Schema<PutDeliveryChannelRequest> =
  s.object<PutDeliveryChannelRequest>(
    {
      deliveryChannel: deliveryChannelSchema,
      _keysMap: {
        deliveryChannel: "DeliveryChannel",
      },
    },
    { additionalProperties: s.json() },
  );
