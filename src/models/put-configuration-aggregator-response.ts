import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationAggregatorSchema, type ConfigurationAggregator } from "./configuration-aggregator.js";

export type PutConfigurationAggregatorResponse = {
  configurationAggregator?: ConfigurationAggregator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putConfigurationAggregatorResponseSchema: Schema<PutConfigurationAggregatorResponse> =
  s.object<PutConfigurationAggregatorResponse>(
    {
      configurationAggregator: s.optional(s.lazy(() => configurationAggregatorSchema)),
      _keysMap: {
        configurationAggregator: "ConfigurationAggregator",
      },
    },
    { additionalProperties: s.json() },
  );
