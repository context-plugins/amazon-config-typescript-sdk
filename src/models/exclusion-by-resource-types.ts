import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeVariantRnfxzqSchema,
  type ResourceTypeVariantRnfxzq,
} from "./resource-type-variant-rnfxzq.js";

export type ExclusionByResourceTypes = {
  /**
   * A comma-separated list of resource types to exclude from recording by the configuration
   * recorder.
   */
  resourceTypes?: ResourceTypeVariantRnfxzq[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exclusionByResourceTypesSchema: Schema<ExclusionByResourceTypes> =
  s.object<ExclusionByResourceTypes>(
    {
      resourceTypes: s.optional(s.array(s.lazy(() => resourceTypeVariantRnfxzqSchema))),
    },
    { additionalProperties: s.json() },
  );
