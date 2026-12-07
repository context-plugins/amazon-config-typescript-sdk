import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource compliance status. For the AggregationEvaluationResult data type, Config supports
 * only the COMPLIANT and NON_COMPLIANT. Config does not support the NOT_APPLICABLE and
 * INSUFFICIENT_DATA value.
 */
export const ComplianceTypeAggregateEvaluationResult = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  NotApplicable: "NOT_APPLICABLE",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceTypeAggregateEvaluationResult =
  | (typeof ComplianceTypeAggregateEvaluationResult)[keyof typeof ComplianceTypeAggregateEvaluationResult]
  | (string & {});

export const complianceTypeAggregateEvaluationResultSchema: EnumSchema<ComplianceTypeAggregateEvaluationResult> =
  s.enumOf<ComplianceTypeAggregateEvaluationResult>(ComplianceTypeAggregateEvaluationResult);
