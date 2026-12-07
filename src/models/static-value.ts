import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StaticValue = {
  /** A list of values. For example, the ARN of the assumed role. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staticValueSchema: Schema<StaticValue> = s.object<StaticValue>(
  {
    values: s.array(s.string()),
    _keysMap: {
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
