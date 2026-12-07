import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationAggregationSource = {
  /**
   * ARN of the IAM role used to retrieve Amazon Web Services Organization details associated with
   * the aggregator account.
   */
  roleArn: string;
  /** The source regions being aggregated. */
  awsRegions?: string[];
  /** If true, aggregate existing Config regions and future regions. */
  allAwsRegions?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationAggregationSourceSchema: Schema<OrganizationAggregationSource> =
  s.object<OrganizationAggregationSource>(
    {
      roleArn: s.string(),
      awsRegions: s.optional(s.array(s.string())),
      allAwsRegions: s.optional(s.boolean()),
      _keysMap: {
        roleArn: "RoleArn",
        awsRegions: "AwsRegions",
        allAwsRegions: "AllAwsRegions",
      },
    },
    { additionalProperties: s.json() },
  );
