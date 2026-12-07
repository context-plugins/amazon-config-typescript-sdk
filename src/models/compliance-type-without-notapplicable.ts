import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The compliance status of the conformance pack. */
export const ComplianceTypeWithoutNotapplicable = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceTypeWithoutNotapplicable =
  | (typeof ComplianceTypeWithoutNotapplicable)[keyof typeof ComplianceTypeWithoutNotapplicable]
  | (string & {});

export const complianceTypeWithoutNotapplicableSchema: EnumSchema<ComplianceTypeWithoutNotapplicable> =
  s.enumOf<ComplianceTypeWithoutNotapplicable>(ComplianceTypeWithoutNotapplicable);
