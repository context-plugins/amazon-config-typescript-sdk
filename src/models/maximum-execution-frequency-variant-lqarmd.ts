import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The maximum frequency with which Config runs evaluations for a rule. Your Config Custom Policy
 * rule is triggered when Config delivers the configuration snapshot. For more information, see
 * ConfigSnapshotDeliveryProperties.
 */
export const MaximumExecutionFrequencyVariantLqarmd = {
  OneHour: "One_Hour",
  ThreeHours: "Three_Hours",
  SixHours: "Six_Hours",
  TwelveHours: "Twelve_Hours",
  TwentyFourHours: "TwentyFour_Hours",
} as const;
export type MaximumExecutionFrequencyVariantLqarmd =
  | (typeof MaximumExecutionFrequencyVariantLqarmd)[keyof typeof MaximumExecutionFrequencyVariantLqarmd]
  | (string & {});

export const maximumExecutionFrequencyVariantLqarmdSchema: EnumSchema<MaximumExecutionFrequencyVariantLqarmd> =
  s.enumOf<MaximumExecutionFrequencyVariantLqarmd>(MaximumExecutionFrequencyVariantLqarmd);
