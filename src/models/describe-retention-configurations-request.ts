import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeRetentionConfigurationsRequest = {
  /**
   * A list of names of retention configurations for which you want details. If you do not specify a
   * name, Config returns details for all the retention configurations for that account. Currently,
   * Config supports only one retention configuration per region in your account.
   */
  retentionConfigurationNames?: string[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRetentionConfigurationsRequestSchema: Schema<DescribeRetentionConfigurationsRequest> =
  s.object<DescribeRetentionConfigurationsRequest>(
    {
      retentionConfigurationNames: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        retentionConfigurationNames: "RetentionConfigurationNames",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
