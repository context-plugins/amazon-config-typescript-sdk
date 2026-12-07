import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationItemSchema, type ConfigurationItem } from "./configuration-item.js";

export type GetAggregateResourceConfigResponse = {
  configurationItem?: ConfigurationItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAggregateResourceConfigResponseSchema: Schema<GetAggregateResourceConfigResponse> =
  s.object<GetAggregateResourceConfigResponse>(
    {
      configurationItem: s.optional(s.lazy(() => configurationItemSchema)),
      _keysMap: {
        configurationItem: "ConfigurationItem",
      },
    },
    { additionalProperties: s.json() },
  );
