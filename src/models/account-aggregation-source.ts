import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountAggregationSource = {
  /** The 12-digit account ID of the account being aggregated. */
  accountIds: string[];
  /** If true, aggregate existing Config regions and future regions. */
  allAwsRegions?: boolean;
  /** The source regions being aggregated. */
  awsRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAggregationSourceSchema: Schema<AccountAggregationSource> =
  s.object<AccountAggregationSource>(
    {
      accountIds: s.array(s.string()),
      allAwsRegions: s.optional(s.boolean()),
      awsRegions: s.optional(s.array(s.string())),
      _keysMap: {
        accountIds: "AccountIds",
        allAwsRegions: "AllAwsRegions",
        awsRegions: "AwsRegions",
      },
    },
    { additionalProperties: s.json() },
  );
