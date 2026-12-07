import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource compliance status. For the GetAggregateComplianceDetailsByConfigRuleRequest data
 * type, Config supports only the COMPLIANT and NON_COMPLIANT. Config does not support the
 * NOT_APPLICABLE and INSUFFICIENT_DATA values.
 */
export const ComplianceTypeGetAggregateComplianceDetailsByConfigRuleRequest = {
  Compliant: "COMPLIANT",
  NonCompliant: "NON_COMPLIANT",
  NotApplicable: "NOT_APPLICABLE",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type ComplianceTypeGetAggregateComplianceDetailsByConfigRuleRequest =
  | (typeof ComplianceTypeGetAggregateComplianceDetailsByConfigRuleRequest)[keyof typeof ComplianceTypeGetAggregateComplianceDetailsByConfigRuleRequest]
  | (string & {});

export const complianceTypeGetAggregateComplianceDetailsByConfigRuleRequestSchema: EnumSchema<ComplianceTypeGetAggregateComplianceDetailsByConfigRuleRequest> =
  s.enumOf<ComplianceTypeGetAggregateComplianceDetailsByConfigRuleRequest>(
    ComplianceTypeGetAggregateComplianceDetailsByConfigRuleRequest,
  );
