import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ComplianceTypeVariantIhvuir = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  NotApplicable: "NOT_APPLICABLE",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceTypeVariantIhvuir =
  | (typeof ComplianceTypeVariantIhvuir)[keyof typeof ComplianceTypeVariantIhvuir]
  | (string & {});

export const complianceTypeVariantIhvuirSchema: EnumSchema<ComplianceTypeVariantIhvuir> =
  s.enumOf<ComplianceTypeVariantIhvuir>(ComplianceTypeVariantIhvuir);
