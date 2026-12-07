import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AggregateConformancePackComplianceSummaryFilters = {
  /** The 12-digit Amazon Web Services account ID of the source account. */
  accountId?: string;
  /** The source Amazon Web Services Region from where the data is aggregated. */
  awsRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateConformancePackComplianceSummaryFiltersSchema: Schema<AggregateConformancePackComplianceSummaryFilters> =
  s.object<AggregateConformancePackComplianceSummaryFilters>(
    {
      accountId: s.optional(s.string()),
      awsRegion: s.optional(s.string()),
      _keysMap: {
        accountId: "AccountId",
        awsRegion: "AwsRegion",
      },
    },
    { additionalProperties: s.json() },
  );
