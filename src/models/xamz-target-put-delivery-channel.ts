import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutDeliveryChannel = {
  StarlingDoveServicePutDeliveryChannel: "StarlingDoveService.PutDeliveryChannel",
} as const;
export type XAmzTargetPutDeliveryChannel =
  | (typeof XAmzTargetPutDeliveryChannel)[keyof typeof XAmzTargetPutDeliveryChannel]
  | (string & {});

export const xAmzTargetPutDeliveryChannelSchema: EnumSchema<XAmzTargetPutDeliveryChannel> =
  s.enumOf<XAmzTargetPutDeliveryChannel>(XAmzTargetPutDeliveryChannel);
