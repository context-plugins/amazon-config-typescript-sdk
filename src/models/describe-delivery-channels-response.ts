import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryChannelSchema, type DeliveryChannel } from "./delivery-channel.js";

export type DescribeDeliveryChannelsResponse = {
  /** A list that contains the descriptions of the specified delivery channel. */
  deliveryChannels?: DeliveryChannel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeliveryChannelsResponseSchema: Schema<DescribeDeliveryChannelsResponse> =
  s.object<DescribeDeliveryChannelsResponse>(
    {
      deliveryChannels: s.optional(s.array(s.lazy(() => deliveryChannelSchema))),
      _keysMap: {
        deliveryChannels: "DeliveryChannels",
      },
    },
    { additionalProperties: s.json() },
  );
