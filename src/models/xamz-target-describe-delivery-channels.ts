import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDeliveryChannels = {
  StarlingDoveServiceDescribeDeliveryChannels: "StarlingDoveService.DescribeDeliveryChannels",
} as const;
export type XAmzTargetDescribeDeliveryChannels =
  | (typeof XAmzTargetDescribeDeliveryChannels)[keyof typeof XAmzTargetDescribeDeliveryChannels]
  | (string & {});

export const xAmzTargetDescribeDeliveryChannelsSchema: EnumSchema<XAmzTargetDescribeDeliveryChannels> =
  s.enumOf<XAmzTargetDescribeDeliveryChannels>(XAmzTargetDescribeDeliveryChannels);
