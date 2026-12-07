import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters the results by compliance. The allowed values are COMPLIANT and NON_COMPLIANT.
 * INSUFFICIENT_DATA is not supported.
 */
export const ComplianceTypeVariantOggfop = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceTypeVariantOggfop =
  | (typeof ComplianceTypeVariantOggfop)[keyof typeof ComplianceTypeVariantOggfop]
  | (string & {});

export const complianceTypeVariantOggfopSchema: EnumSchema<ComplianceTypeVariantOggfop> =
  s.enumOf<ComplianceTypeVariantOggfop>(ComplianceTypeVariantOggfop);
