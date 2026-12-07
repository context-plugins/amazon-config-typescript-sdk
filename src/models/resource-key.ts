import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeVariantTweggiSchema,
  type ResourceTypeVariantTweggi,
} from "./resource-type-variant-tweggi.js";

export type ResourceKey = {
  /** The resource type. */
  resourceType: ResourceTypeVariantTweggi;
  /** The ID of the resource (for example., sg-xxxxxx). */
  resourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceKeySchema: Schema<ResourceKey> = s.object<ResourceKey>(
  {
    resourceType: resourceTypeVariantTweggiSchema,
    resourceId: s.string(),
  },
  { additionalProperties: s.json() },
);
