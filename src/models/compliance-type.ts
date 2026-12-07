import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether an Amazon Web Services resource or Config rule is compliant. A resource is
 * compliant if it complies with all of the Config rules that evaluate it. A resource is
 * noncompliant if it does not comply with one or more of these rules. A rule is compliant if all of
 * the resources that the rule evaluates comply with it. A rule is noncompliant if any of these
 * resources do not comply. Config returns the INSUFFICIENT_DATA value when no evaluation results
 * are available for the Amazon Web Services resource or Config rule. For the Compliance data type,
 * Config supports only COMPLIANT, NON_CO
 */
export const ComplianceType = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  NotApplicable: "NOT_APPLICABLE",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceType = (typeof ComplianceType)[keyof typeof ComplianceType] | (string & {});

export const complianceTypeSchema: EnumSchema<ComplianceType> = s.enumOf<ComplianceType>(ComplianceType);
