import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDeliveryChannel = {
  StarlingDoveServiceDeleteDeliveryChannel: "StarlingDoveService.DeleteDeliveryChannel",
} as const;
export type XAmzTargetDeleteDeliveryChannel =
  | (typeof XAmzTargetDeleteDeliveryChannel)[keyof typeof XAmzTargetDeleteDeliveryChannel]
  | (string & {});

export const xAmzTargetDeleteDeliveryChannelSchema: EnumSchema<XAmzTargetDeleteDeliveryChannel> =
  s.enumOf<XAmzTargetDeleteDeliveryChannel>(XAmzTargetDeleteDeliveryChannel);
