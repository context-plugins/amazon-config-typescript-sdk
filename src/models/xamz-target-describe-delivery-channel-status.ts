import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDeliveryChannelStatus = {
  StarlingDoveServiceDescribeDeliveryChannelStatus: "StarlingDoveService.DescribeDeliveryChannelStatus",
} as const;
export type XAmzTargetDescribeDeliveryChannelStatus =
  | (typeof XAmzTargetDescribeDeliveryChannelStatus)[keyof typeof XAmzTargetDescribeDeliveryChannelStatus]
  | (string & {});

export const xAmzTargetDescribeDeliveryChannelStatusSchema: EnumSchema<XAmzTargetDescribeDeliveryChannelStatus> =
  s.enumOf<XAmzTargetDescribeDeliveryChannelStatus>(XAmzTargetDescribeDeliveryChannelStatus);
