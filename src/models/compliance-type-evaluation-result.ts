import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the Amazon Web Services resource complies with the Config rule that evaluated
 * it. For the EvaluationResult data type, Config supports only the COMPLIANT, NON_COMPLIANT, and
 * NOT_APPLICABLE values. Config does not support the INSUFFICIENT_DATA value for the
 * EvaluationResult data type.
 */
export const ComplianceTypeEvaluationResult = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  NotApplicable: "NOT_APPLICABLE",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceTypeEvaluationResult =
  | (typeof ComplianceTypeEvaluationResult)[keyof typeof ComplianceTypeEvaluationResult]
  | (string & {});

export const complianceTypeEvaluationResultSchema: EnumSchema<ComplianceTypeEvaluationResult> =
  s.enumOf<ComplianceTypeEvaluationResult>(ComplianceTypeEvaluationResult);
