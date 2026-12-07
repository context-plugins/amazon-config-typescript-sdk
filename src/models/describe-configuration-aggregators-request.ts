import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeConfigurationAggregatorsRequest = {
  /** The name of the configuration aggregators. */
  configurationAggregatorNames?: string[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /**
   * The maximum number of configuration aggregators returned on each page. The default is maximum.
   * If you specify 0, Config uses the default.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigurationAggregatorsRequestSchema: Schema<DescribeConfigurationAggregatorsRequest> =
  s.object<DescribeConfigurationAggregatorsRequest>(
    {
      configurationAggregatorNames: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        configurationAggregatorNames: "ConfigurationAggregatorNames",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
