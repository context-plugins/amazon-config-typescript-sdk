import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteResourceConfigRequest = {
  /** The type of the resource. */
  resourceType: string;
  /** Unique identifier of the resource. */
  resourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteResourceConfigRequestSchema: Schema<DeleteResourceConfigRequest> =
  s.object<DeleteResourceConfigRequest>(
    {
      resourceType: s.string(),
      resourceId: s.string(),
      _keysMap: {
        resourceType: "ResourceType",
        resourceId: "ResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
