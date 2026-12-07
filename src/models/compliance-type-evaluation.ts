import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the Amazon Web Services resource complies with the Config rule that it was
 * evaluated against. For the Evaluation data type, Config supports only the COMPLIANT,
 * NON_COMPLIANT, and NOT_APPLICABLE values. Config does not support the INSUFFICIENT_DATA value for
 * this data type. Similarly, Config does not accept INSUFFICIENT_DATA as the value for
 * ComplianceType from a PutEvaluations request. For example, an Lambda function for a custom Config
 * rule cannot pass an INSUFFICIENT_DATA value to Config.
 */
export const ComplianceTypeEvaluation = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  NotApplicable: "NOT_APPLICABLE",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceTypeEvaluation =
  | (typeof ComplianceTypeEvaluation)[keyof typeof ComplianceTypeEvaluation]
  | (string & {});

export const complianceTypeEvaluationSchema: EnumSchema<ComplianceTypeEvaluation> =
  s.enumOf<ComplianceTypeEvaluation>(ComplianceTypeEvaluation);
