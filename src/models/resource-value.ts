import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceValue = {
  /** The value is a resource ID. @default "RESOURCE_ID" */
  value?: "RESOURCE_ID";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceValueSchema: Schema<ResourceValue> = s.object<ResourceValue>(
  {
    value: s.defaulted(s.literal("RESOURCE_ID"), "RESOURCE_ID"),
    _keysMap: {
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
