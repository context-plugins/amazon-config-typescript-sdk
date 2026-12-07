import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateResourceIdentifierSchema,
  type AggregateResourceIdentifier,
} from "./aggregate-resource-identifier.js";

export type BatchGetAggregateResourceConfigRequest = {
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  /** A list of aggregate ResourceIdentifiers objects. */
  resourceIdentifiers: AggregateResourceIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAggregateResourceConfigRequestSchema: Schema<BatchGetAggregateResourceConfigRequest> =
  s.object<BatchGetAggregateResourceConfigRequest>(
    {
      configurationAggregatorName: s.string(),
      resourceIdentifiers: s.array(s.lazy(() => aggregateResourceIdentifierSchema)),
      _keysMap: {
        configurationAggregatorName: "ConfigurationAggregatorName",
        resourceIdentifiers: "ResourceIdentifiers",
      },
    },
    { additionalProperties: s.json() },
  );
