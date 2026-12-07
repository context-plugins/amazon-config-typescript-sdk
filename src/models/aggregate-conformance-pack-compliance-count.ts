import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AggregateConformancePackComplianceCount = {
  /** Number of compliant conformance packs. */
  compliantConformancePackCount?: number;
  /** Number of noncompliant conformance packs. */
  nonCompliantConformancePackCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateConformancePackComplianceCountSchema: Schema<AggregateConformancePackComplianceCount> =
  s.object<AggregateConformancePackComplianceCount>(
    {
      compliantConformancePackCount: s.optional(s.int()),
      nonCompliantConformancePackCount: s.optional(s.int()),
      _keysMap: {
        compliantConformancePackCount: "CompliantConformancePackCount",
        nonCompliantConformancePackCount: "NonCompliantConformancePackCount",
      },
    },
    { additionalProperties: s.json() },
  );
