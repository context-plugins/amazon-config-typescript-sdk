import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDeliveryChannelsRequest = {
  /** A list of delivery channel names. */
  deliveryChannelNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeliveryChannelsRequestSchema: Schema<DescribeDeliveryChannelsRequest> =
  s.object<DescribeDeliveryChannelsRequest>(
    {
      deliveryChannelNames: s.optional(s.array(s.string())),
      _keysMap: {
        deliveryChannelNames: "DeliveryChannelNames",
      },
    },
    { additionalProperties: s.json() },
  );
