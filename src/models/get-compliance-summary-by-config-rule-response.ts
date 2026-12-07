import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { complianceSummarySchema, type ComplianceSummary } from "./compliance-summary.js";

export type GetComplianceSummaryByConfigRuleResponse = {
  complianceSummary?: ComplianceSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComplianceSummaryByConfigRuleResponseSchema: Schema<GetComplianceSummaryByConfigRuleResponse> =
  s.object<GetComplianceSummaryByConfigRuleResponse>(
    {
      complianceSummary: s.optional(s.lazy(() => complianceSummarySchema)),
      _keysMap: {
        complianceSummary: "ComplianceSummary",
      },
    },
    { additionalProperties: s.json() },
  );
