import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemediationExceptionResourceKey = {
  /** The type of a resource. */
  resourceType?: string;
  /** The ID of the resource (for example., sg-xxxxxx). */
  resourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remediationExceptionResourceKeySchema: Schema<RemediationExceptionResourceKey> =
  s.object<RemediationExceptionResourceKey>(
    {
      resourceType: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      _keysMap: {
        resourceType: "ResourceType",
        resourceId: "ResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
