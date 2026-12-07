import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retentionConfigurationSchema, type RetentionConfiguration } from "./retention-configuration.js";

export type DescribeRetentionConfigurationsResponse = {
  /** Returns a retention configuration object. */
  retentionConfigurations?: RetentionConfiguration[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRetentionConfigurationsResponseSchema: Schema<DescribeRetentionConfigurationsResponse> =
  s.object<DescribeRetentionConfigurationsResponse>(
    {
      retentionConfigurations: s.optional(s.array(s.lazy(() => retentionConfigurationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        retentionConfigurations: "RetentionConfigurations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
