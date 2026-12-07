import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryChannelStatusSchema, type DeliveryChannelStatus } from "./delivery-channel-status.js";

export type DescribeDeliveryChannelStatusResponse = {
  /** A list that contains the status of a specified delivery channel. */
  deliveryChannelsStatus?: DeliveryChannelStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeliveryChannelStatusResponseSchema: Schema<DescribeDeliveryChannelStatusResponse> =
  s.object<DescribeDeliveryChannelStatusResponse>(
    {
      deliveryChannelsStatus: s.optional(s.array(s.lazy(() => deliveryChannelStatusSchema))),
      _keysMap: {
        deliveryChannelsStatus: "DeliveryChannelsStatus",
      },
    },
    { additionalProperties: s.json() },
  );
