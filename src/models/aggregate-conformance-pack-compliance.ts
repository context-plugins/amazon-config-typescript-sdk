import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeWithoutNotapplicableSchema,
  type ComplianceTypeWithoutNotapplicable,
} from "./compliance-type-without-notapplicable.js";

export type AggregateConformancePackCompliance = {
  /** The compliance status of the conformance pack. */
  complianceType?: ComplianceTypeWithoutNotapplicable;
  /** The number of compliant Config Rules. */
  compliantRuleCount?: number;
  /** The number of noncompliant Config Rules. */
  nonCompliantRuleCount?: number;
  /**
   * Total number of compliant rules, noncompliant rules, and the rules that do not have any
   * applicable resources to evaluate upon resulting in insufficient data.
   */
  totalRuleCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateConformancePackComplianceSchema: Schema<AggregateConformancePackCompliance> =
  s.object<AggregateConformancePackCompliance>(
    {
      complianceType: s.optional(s.lazy(() => complianceTypeWithoutNotapplicableSchema)),
      compliantRuleCount: s.optional(s.int()),
      nonCompliantRuleCount: s.optional(s.int()),
      totalRuleCount: s.optional(s.int()),
      _keysMap: {
        complianceType: "ComplianceType",
        compliantRuleCount: "CompliantRuleCount",
        nonCompliantRuleCount: "NonCompliantRuleCount",
        totalRuleCount: "TotalRuleCount",
      },
    },
    { additionalProperties: s.json() },
  );
