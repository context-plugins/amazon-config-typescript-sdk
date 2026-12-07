import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeRelationshipSchema,
  type ResourceTypeRelationship,
} from "./resource-type-relationship.js";

export type Relationship = {
  /** The resource type of the related resource. */
  resourceType?: ResourceTypeRelationship;
  /** The ID of the related resource (for example, sg-xxxxxx). */
  resourceId?: string;
  /** The custom name of the related resource, if available. */
  resourceName?: string;
  /** The type of relationship with the related resource. */
  relationshipName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipSchema: Schema<Relationship> = s.object<Relationship>(
  {
    resourceType: s.optional(s.lazy(() => resourceTypeRelationshipSchema)),
    resourceId: s.optional(s.string()),
    resourceName: s.optional(s.string()),
    relationshipName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
