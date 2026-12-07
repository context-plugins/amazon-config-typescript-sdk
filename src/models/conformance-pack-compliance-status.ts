import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the conformance pack. */
export const ConformancePackComplianceStatus = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ConformancePackComplianceStatus =
  | (typeof ConformancePackComplianceStatus)[keyof typeof ConformancePackComplianceStatus]
  | (string & {});

export const conformancePackComplianceStatusSchema: EnumSchema<ConformancePackComplianceStatus> =
  s.enumOf<ConformancePackComplianceStatus>(ConformancePackComplianceStatus);
