import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldInfoSchema, type FieldInfo } from "./field-info.js";

export type QueryInfo = {
  /** Returns a FieldInfo object. */
  selectFields?: FieldInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryInfoSchema: Schema<QueryInfo> = s.object<QueryInfo>(
  {
    selectFields: s.optional(s.array(s.lazy(() => fieldInfoSchema))),
    _keysMap: {
      selectFields: "SelectFields",
    },
  },
  { additionalProperties: s.json() },
);
