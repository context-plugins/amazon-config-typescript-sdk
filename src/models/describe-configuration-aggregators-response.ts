import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationAggregatorSchema, type ConfigurationAggregator } from "./configuration-aggregator.js";

export type DescribeConfigurationAggregatorsResponse = {
  /** Returns a ConfigurationAggregators object. */
  configurationAggregators?: ConfigurationAggregator[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigurationAggregatorsResponseSchema: Schema<DescribeConfigurationAggregatorsResponse> =
  s.object<DescribeConfigurationAggregatorsResponse>(
    {
      configurationAggregators: s.optional(s.array(s.lazy(() => configurationAggregatorSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configurationAggregators: "ConfigurationAggregators",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
