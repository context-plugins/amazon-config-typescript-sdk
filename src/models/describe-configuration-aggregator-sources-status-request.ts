import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateStatusSchema, type UpdateStatus } from "./update-status.js";

export type DescribeConfigurationAggregatorSourcesStatusRequest = {
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  /**
   * Filters the status type. Valid value FAILED indicates errors while moving data. Valid value
   * SUCCEEDED indicates the data was successfully moved. Valid value OUTDATED indicates the data is
   * not the most recent.
   */
  updateStatus?: UpdateStatus[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /**
   * The maximum number of AggregatorSourceStatus returned on each page. The default is maximum. If
   * you specify 0, Config uses the default.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigurationAggregatorSourcesStatusRequestSchema: Schema<DescribeConfigurationAggregatorSourcesStatusRequest> =
  s.object<DescribeConfigurationAggregatorSourcesStatusRequest>(
    {
      configurationAggregatorName: s.string(),
      updateStatus: s.optional(s.array(s.lazy(() => updateStatusSchema))),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        configurationAggregatorName: "ConfigurationAggregatorName",
        updateStatus: "UpdateStatus",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
