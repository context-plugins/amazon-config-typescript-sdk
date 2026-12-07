import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The maximum frequency with which Config runs evaluations for a rule. You can specify a value for
 * MaximumExecutionFrequency when: This is for an Config managed rule that is triggered at a
 * periodic frequency. Your custom rule is triggered when Config delivers the configuration
 * snapshot. For more information, see ConfigSnapshotDeliveryProperties. By default, rules with a
 * periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for
 * the MaximumExecutionFrequency parameter.
 */
export const MaximumExecutionFrequencyConfigRule = {
  OneHour: "One_Hour",
  ThreeHours: "Three_Hours",
  SixHours: "Six_Hours",
  TwelveHours: "Twelve_Hours",
  TwentyFourHours: "TwentyFour_Hours",
} as const;
export type MaximumExecutionFrequencyConfigRule =
  | (typeof MaximumExecutionFrequencyConfigRule)[keyof typeof MaximumExecutionFrequencyConfigRule]
  | (string & {});

export const maximumExecutionFrequencyConfigRuleSchema: EnumSchema<MaximumExecutionFrequencyConfigRule> =
  s.enumOf<MaximumExecutionFrequencyConfigRule>(MaximumExecutionFrequencyConfigRule);
