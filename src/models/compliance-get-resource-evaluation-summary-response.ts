import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The compliance status of the resource evaluation summary. */
export const ComplianceGetResourceEvaluationSummaryResponse = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  NotApplicable: "NOT_APPLICABLE",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceGetResourceEvaluationSummaryResponse =
  | (typeof ComplianceGetResourceEvaluationSummaryResponse)[keyof typeof ComplianceGetResourceEvaluationSummaryResponse]
  | (string & {});

export const complianceGetResourceEvaluationSummaryResponseSchema: EnumSchema<ComplianceGetResourceEvaluationSummaryResponse> =
  s.enumOf<ComplianceGetResourceEvaluationSummaryResponse>(ComplianceGetResourceEvaluationSummaryResponse);
