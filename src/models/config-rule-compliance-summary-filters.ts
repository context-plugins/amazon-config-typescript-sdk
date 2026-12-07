import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfigRuleComplianceSummaryFilters = {
  /** The 12-digit account ID of the source account. */
  accountId?: string;
  /** The source region where the data is aggregated. */
  awsRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configRuleComplianceSummaryFiltersSchema: Schema<ConfigRuleComplianceSummaryFilters> =
  s.object<ConfigRuleComplianceSummaryFilters>(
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
