import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateConformancePackComplianceCountSchema,
  type AggregateConformancePackComplianceCount,
} from "./aggregate-conformance-pack-compliance-count.js";

export type AggregateConformancePackComplianceSummary = {
  complianceSummary?: AggregateConformancePackComplianceCount;
  /** Groups the result based on Amazon Web Services account ID or Amazon Web Services Region. */
  groupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateConformancePackComplianceSummarySchema: Schema<AggregateConformancePackComplianceSummary> =
  s.object<AggregateConformancePackComplianceSummary>(
    {
      complianceSummary: s.optional(s.lazy(() => aggregateConformancePackComplianceCountSchema)),
      groupName: s.optional(s.string()),
      _keysMap: {
        complianceSummary: "ComplianceSummary",
        groupName: "GroupName",
      },
    },
    { additionalProperties: s.json() },
  );
