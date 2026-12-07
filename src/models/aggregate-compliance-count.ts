import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { complianceSummarySchema, type ComplianceSummary } from "./compliance-summary.js";

export type AggregateComplianceCount = {
  /** The 12-digit account ID or region based on the GroupByKey value. */
  groupName?: string;
  complianceSummary?: ComplianceSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateComplianceCountSchema: Schema<AggregateComplianceCount> =
  s.object<AggregateComplianceCount>(
    {
      groupName: s.optional(s.string()),
      complianceSummary: s.optional(s.lazy(() => complianceSummarySchema)),
      _keysMap: {
        groupName: "GroupName",
        complianceSummary: "ComplianceSummary",
      },
    },
    { additionalProperties: s.json() },
  );
