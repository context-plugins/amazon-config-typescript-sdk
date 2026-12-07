import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baseConfigurationItemSchema, type BaseConfigurationItem } from "./base-configuration-item.js";
import { resourceKeySchema, type ResourceKey } from "./resource-key.js";

export type BatchGetResourceConfigResponse = {
  /** A list that contains the current configuration of one or more resources. */
  baseConfigurationItems?: BaseConfigurationItem[];
  /**
   * A list of resource keys that were not processed with the current response. The
   * unprocessesResourceKeys value is in the same form as ResourceKeys, so the value can be directly
   * provided to a subsequent BatchGetResourceConfig operation. If there are no unprocessed resource
   * keys, the response contains an empty unprocessedResourceKeys list.
   */
  unprocessedResourceKeys?: ResourceKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetResourceConfigResponseSchema: Schema<BatchGetResourceConfigResponse> =
  s.object<BatchGetResourceConfigResponse>(
    {
      baseConfigurationItems: s.optional(s.array(s.lazy(() => baseConfigurationItemSchema))),
      unprocessedResourceKeys: s.optional(s.array(s.lazy(() => resourceKeySchema))),
    },
    { additionalProperties: s.json() },
  );
