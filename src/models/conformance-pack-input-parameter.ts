import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConformancePackInputParameter = {
  /** One part of a key-value pair. */
  parameterName: string;
  /** Another part of the key-value pair. */
  parameterValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conformancePackInputParameterSchema: Schema<ConformancePackInputParameter> =
  s.object<ConformancePackInputParameter>(
    {
      parameterName: s.string(),
      parameterValue: s.string(),
      _keysMap: {
        parameterName: "ParameterName",
        parameterValue: "ParameterValue",
      },
    },
    { additionalProperties: s.json() },
  );
