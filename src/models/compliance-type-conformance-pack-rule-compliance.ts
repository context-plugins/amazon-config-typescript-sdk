import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Compliance of the Config rule. */
export const ComplianceTypeConformancePackRuleCompliance = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceTypeConformancePackRuleCompliance =
  | (typeof ComplianceTypeConformancePackRuleCompliance)[keyof typeof ComplianceTypeConformancePackRuleCompliance]
  | (string & {});

export const complianceTypeConformancePackRuleComplianceSchema: EnumSchema<ComplianceTypeConformancePackRuleCompliance> =
  s.enumOf<ComplianceTypeConformancePackRuleCompliance>(ComplianceTypeConformancePackRuleCompliance);
