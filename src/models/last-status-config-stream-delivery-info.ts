import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the last attempted delivery. Note Providing an SNS topic on a DeliveryChannel for
 * Config is optional. If the SNS delivery is turned off, the last status will be Not_Applicable.
 */
export const LastStatusConfigStreamDeliveryInfo = {
  Success: "Success",
  Failure: "Failure",
  NotApplicable: "Not_Applicable",
} as const;
export type LastStatusConfigStreamDeliveryInfo =
  | (typeof LastStatusConfigStreamDeliveryInfo)[keyof typeof LastStatusConfigStreamDeliveryInfo]
  | (string & {});

export const lastStatusConfigStreamDeliveryInfoSchema: EnumSchema<LastStatusConfigStreamDeliveryInfo> =
  s.enumOf<LastStatusConfigStreamDeliveryInfo>(LastStatusConfigStreamDeliveryInfo);
