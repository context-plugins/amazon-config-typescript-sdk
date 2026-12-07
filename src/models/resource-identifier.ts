import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeResourceIdentifierSchema,
  type ResourceTypeResourceIdentifier,
} from "./resource-type-resource-identifier.js";

export type ResourceIdentifier = {
  /** The type of resource. */
  resourceType?: ResourceTypeResourceIdentifier;
  /** The ID of the resource (for example, sg-xxxxxx). */
  resourceId?: string;
  /** The custom name of the resource (if available). */
  resourceName?: string;
  /** The time that the resource was deleted. */
  resourceDeletionTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceIdentifierSchema: Schema<ResourceIdentifier> = s.object<ResourceIdentifier>(
  {
    resourceType: s.optional(s.lazy(() => resourceTypeResourceIdentifierSchema)),
    resourceId: s.optional(s.string()),
    resourceName: s.optional(s.string()),
    resourceDeletionTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
