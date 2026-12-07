import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type AggregatorFilterResourceType = {
  /**
   * The type of resource type filter to apply. INCLUDE specifies that the list of resource types in
   * the Value field will be aggregated and no other resource types will be filtered.
   */
  type?: Type;
  /** Comma-separate list of resource types to filter your aggregated configuration recorders. */
  value?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregatorFilterResourceTypeSchema: Schema<AggregatorFilterResourceType> =
  s.object<AggregatorFilterResourceType>(
    {
      type: s.optional(s.lazy(() => typeSchema)),
      value: s.optional(s.array(s.string())),
      _keysMap: {
        type: "Type",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
