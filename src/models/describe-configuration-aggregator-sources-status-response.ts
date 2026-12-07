import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregatedSourceStatusSchema, type AggregatedSourceStatus } from "./aggregated-source-status.js";

export type DescribeConfigurationAggregatorSourcesStatusResponse = {
  /** Returns an AggregatedSourceStatus object. */
  aggregatedSourceStatusList?: AggregatedSourceStatus[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigurationAggregatorSourcesStatusResponseSchema: Schema<DescribeConfigurationAggregatorSourcesStatusResponse> =
  s.object<DescribeConfigurationAggregatorSourcesStatusResponse>(
    {
      aggregatedSourceStatusList: s.optional(s.array(s.lazy(() => aggregatedSourceStatusSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        aggregatedSourceStatusList: "AggregatedSourceStatusList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
