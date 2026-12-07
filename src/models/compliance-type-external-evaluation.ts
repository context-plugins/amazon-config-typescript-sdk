import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The compliance of the Amazon Web Services resource. The valid values are COMPLIANT,
 * NON_COMPLIANT, and NOT_APPLICABLE.
 */
export const ComplianceTypeExternalEvaluation = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  NotApplicable: "NOT_APPLICABLE",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceTypeExternalEvaluation =
  | (typeof ComplianceTypeExternalEvaluation)[keyof typeof ComplianceTypeExternalEvaluation]
  | (string & {});

export const complianceTypeExternalEvaluationSchema: EnumSchema<ComplianceTypeExternalEvaluation> =
  s.enumOf<ComplianceTypeExternalEvaluation>(ComplianceTypeExternalEvaluation);
