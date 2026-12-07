import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The frequency with which Config delivers configuration snapshots. */
export const DeliveryFrequency = {
  OneHour: "One_Hour",
  ThreeHours: "Three_Hours",
  SixHours: "Six_Hours",
  TwelveHours: "Twelve_Hours",
  TwentyFourHours: "TwentyFour_Hours",
} as const;
export type DeliveryFrequency = (typeof DeliveryFrequency)[keyof typeof DeliveryFrequency] | (string & {});

export const deliveryFrequencySchema: EnumSchema<DeliveryFrequency> =
  s.enumOf<DeliveryFrequency>(DeliveryFrequency);
