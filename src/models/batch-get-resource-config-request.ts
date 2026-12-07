import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceKeySchema, type ResourceKey } from "./resource-key.js";

export type BatchGetResourceConfigRequest = {
  /**
   * A list of resource keys to be processed with the current request. Each element in the list
   * consists of the resource type and resource ID.
   */
  resourceKeys: ResourceKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetResourceConfigRequestSchema: Schema<BatchGetResourceConfigRequest> =
  s.object<BatchGetResourceConfigRequest>(
    {
      resourceKeys: s.array(s.lazy(() => resourceKeySchema)),
    },
    { additionalProperties: s.json() },
  );
