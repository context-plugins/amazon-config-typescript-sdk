import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The maximum frequency with which Config runs evaluations for a rule. Your custom rule is
 * triggered when Config delivers the configuration snapshot. For more information, see
 * ConfigSnapshotDeliveryProperties. By default, rules with a periodic trigger are evaluated every
 * 24 hours. To change the frequency, specify a valid value for the MaximumExecutionFrequency
 * parameter.
 */
export const MaximumExecutionFrequencyOrganizationCustomRuleMetadata = {
  OneHour: "One_Hour",
  ThreeHours: "Three_Hours",
  SixHours: "Six_Hours",
  TwelveHours: "Twelve_Hours",
  TwentyFourHours: "TwentyFour_Hours",
} as const;
export type MaximumExecutionFrequencyOrganizationCustomRuleMetadata =
  | (typeof MaximumExecutionFrequencyOrganizationCustomRuleMetadata)[keyof typeof MaximumExecutionFrequencyOrganizationCustomRuleMetadata]
  | (string & {});

export const maximumExecutionFrequencyOrganizationCustomRuleMetadataSchema: EnumSchema<MaximumExecutionFrequencyOrganizationCustomRuleMetadata> =
  s.enumOf<MaximumExecutionFrequencyOrganizationCustomRuleMetadata>(
    MaximumExecutionFrequencyOrganizationCustomRuleMetadata,
  );
