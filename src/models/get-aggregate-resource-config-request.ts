import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateResourceIdentifierSchema,
  type AggregateResourceIdentifier,
} from "./aggregate-resource-identifier.js";

export type GetAggregateResourceConfigRequest = {
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  resourceIdentifier: AggregateResourceIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAggregateResourceConfigRequestSchema: Schema<GetAggregateResourceConfigRequest> =
  s.object<GetAggregateResourceConfigRequest>(
    {
      configurationAggregatorName: s.string(),
      resourceIdentifier: aggregateResourceIdentifierSchema,
      _keysMap: {
        configurationAggregatorName: "ConfigurationAggregatorName",
        resourceIdentifier: "ResourceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
