import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The maximum frequency with which Config runs evaluations for a rule. This is for an Config
 * managed rule that is triggered at a periodic frequency. By default, rules with a periodic trigger
 * are evaluated every 24 hours. To change the frequency, specify a valid value for the
 * MaximumExecutionFrequency parameter.
 */
export const MaximumExecutionFrequencyOrganizationManagedRuleMetadata = {
  OneHour: "One_Hour",
  ThreeHours: "Three_Hours",
  SixHours: "Six_Hours",
  TwelveHours: "Twelve_Hours",
  TwentyFourHours: "TwentyFour_Hours",
} as const;
export type MaximumExecutionFrequencyOrganizationManagedRuleMetadata =
  | (typeof MaximumExecutionFrequencyOrganizationManagedRuleMetadata)[keyof typeof MaximumExecutionFrequencyOrganizationManagedRuleMetadata]
  | (string & {});

export const maximumExecutionFrequencyOrganizationManagedRuleMetadataSchema: EnumSchema<MaximumExecutionFrequencyOrganizationManagedRuleMetadata> =
  s.enumOf<MaximumExecutionFrequencyOrganizationManagedRuleMetadata>(
    MaximumExecutionFrequencyOrganizationManagedRuleMetadata,
  );
