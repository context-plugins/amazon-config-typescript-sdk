import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The rule compliance status. For the ConfigRuleComplianceFilters data type, Config supports only
 * COMPLIANT and NON_COMPLIANT. Config does not support the NOT_APPLICABLE and the INSUFFICIENT_DATA
 * values.
 */
export const ComplianceTypeConfigRuleComplianceFilters = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  NotApplicable: "NOT_APPLICABLE",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceTypeConfigRuleComplianceFilters =
  | (typeof ComplianceTypeConfigRuleComplianceFilters)[keyof typeof ComplianceTypeConfigRuleComplianceFilters]
  | (string & {});

export const complianceTypeConfigRuleComplianceFiltersSchema: EnumSchema<ComplianceTypeConfigRuleComplianceFilters> =
  s.enumOf<ComplianceTypeConfigRuleComplianceFilters>(ComplianceTypeConfigRuleComplianceFilters);
