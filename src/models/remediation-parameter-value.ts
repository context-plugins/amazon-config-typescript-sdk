import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceValueSchema, type ResourceValue } from "./resource-value.js";
import { staticValueSchema, type StaticValue } from "./static-value.js";

export type RemediationParameterValue = {
  resourceValue?: ResourceValue;
  staticValue?: StaticValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remediationParameterValueSchema: Schema<RemediationParameterValue> =
  s.object<RemediationParameterValue>(
    {
      resourceValue: s.optional(s.lazy(() => resourceValueSchema)),
      staticValue: s.optional(s.lazy(() => staticValueSchema)),
      _keysMap: {
        resourceValue: "ResourceValue",
        staticValue: "StaticValue",
      },
    },
    { additionalProperties: s.json() },
  );
