import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeWithoutNotapplicableSchema,
  type ComplianceTypeWithoutNotapplicable,
} from "./compliance-type-without-notapplicable.js";

export type AggregateConformancePackComplianceFilters = {
  /** The name of the conformance pack. */
  conformancePackName?: string;
  /** The compliance status of the conformance pack. */
  complianceType?: ComplianceTypeWithoutNotapplicable;
  /** The 12-digit Amazon Web Services account ID of the source account. */
  accountId?: string;
  /** The source Amazon Web Services Region from where the data is aggregated. */
  awsRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateConformancePackComplianceFiltersSchema: Schema<AggregateConformancePackComplianceFilters> =
  s.object<AggregateConformancePackComplianceFilters>(
    {
      conformancePackName: s.optional(s.string()),
      complianceType: s.optional(s.lazy(() => complianceTypeWithoutNotapplicableSchema)),
      accountId: s.optional(s.string()),
      awsRegion: s.optional(s.string()),
      _keysMap: {
        conformancePackName: "ConformancePackName",
        complianceType: "ComplianceType",
        accountId: "AccountId",
        awsRegion: "AwsRegion",
      },
    },
    { additionalProperties: s.json() },
  );
