import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteConfigurationAggregatorRequest = {
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConfigurationAggregatorRequestSchema: Schema<DeleteConfigurationAggregatorRequest> =
  s.object<DeleteConfigurationAggregatorRequest>(
    {
      configurationAggregatorName: s.string(),
      _keysMap: {
        configurationAggregatorName: "ConfigurationAggregatorName",
      },
    },
    { additionalProperties: s.json() },
  );
