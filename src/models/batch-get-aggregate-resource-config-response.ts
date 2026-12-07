import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateResourceIdentifierSchema,
  type AggregateResourceIdentifier,
} from "./aggregate-resource-identifier.js";
import { baseConfigurationItemSchema, type BaseConfigurationItem } from "./base-configuration-item.js";

export type BatchGetAggregateResourceConfigResponse = {
  /** A list that contains the current configuration of one or more resources. */
  baseConfigurationItems?: BaseConfigurationItem[];
  /**
   * A list of resource identifiers that were not processed with current scope. The list is empty if
   * all the resources are processed.
   */
  unprocessedResourceIdentifiers?: AggregateResourceIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAggregateResourceConfigResponseSchema: Schema<BatchGetAggregateResourceConfigResponse> =
  s.object<BatchGetAggregateResourceConfigResponse>(
    {
      baseConfigurationItems: s.optional(s.array(s.lazy(() => baseConfigurationItemSchema))),
      unprocessedResourceIdentifiers: s.optional(s.array(s.lazy(() => aggregateResourceIdentifierSchema))),
      _keysMap: {
        baseConfigurationItems: "BaseConfigurationItems",
        unprocessedResourceIdentifiers: "UnprocessedResourceIdentifiers",
      },
    },
    { additionalProperties: s.json() },
  );
