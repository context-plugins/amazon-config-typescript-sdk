import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The frequency at which you want Config to run evaluations for a custom rule with a periodic
 * trigger. If you specify a value for MaximumExecutionFrequency, then MessageType must use the
 * ScheduledNotification value. By default, rules with a periodic trigger are evaluated every 24
 * hours. To change the frequency, specify a valid value for the MaximumExecutionFrequency
 * parameter. Based on the valid value you choose, Config runs evaluations once for each valid
 * value. For example, if you choose Three_Hours, Config runs evaluations once every three hours. In
 * this case, Three_Hours is the frequency of
 */
export const MaximumExecutionFrequency = {
  OneHour: "One_Hour",
  ThreeHours: "Three_Hours",
  SixHours: "Six_Hours",
  TwelveHours: "Twelve_Hours",
  TwentyFourHours: "TwentyFour_Hours",
} as const;
export type MaximumExecutionFrequency =
  | (typeof MaximumExecutionFrequency)[keyof typeof MaximumExecutionFrequency]
  | (string & {});

export const maximumExecutionFrequencySchema: EnumSchema<MaximumExecutionFrequency> =
  s.enumOf<MaximumExecutionFrequency>(MaximumExecutionFrequency);
