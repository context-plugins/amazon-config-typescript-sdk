import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The compliance type. The allowed values are COMPLIANT and NON_COMPLIANT. INSUFFICIENT_DATA is not
 * supported.
 */
export const ComplianceTypeConformancePackEvaluationResult = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceTypeConformancePackEvaluationResult =
  | (typeof ComplianceTypeConformancePackEvaluationResult)[keyof typeof ComplianceTypeConformancePackEvaluationResult]
  | (string & {});

export const complianceTypeConformancePackEvaluationResultSchema: EnumSchema<ComplianceTypeConformancePackEvaluationResult> =
  s.enumOf<ComplianceTypeConformancePackEvaluationResult>(ComplianceTypeConformancePackEvaluationResult);
