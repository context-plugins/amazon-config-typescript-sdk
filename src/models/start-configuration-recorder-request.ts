import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartConfigurationRecorderRequest = {
  /** The name of the customer managed configuration recorder that you want to start. */
  configurationRecorderName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startConfigurationRecorderRequestSchema: Schema<StartConfigurationRecorderRequest> =
  s.object<StartConfigurationRecorderRequest>(
    {
      configurationRecorderName: s.string(),
      _keysMap: {
        configurationRecorderName: "ConfigurationRecorderName",
      },
    },
    { additionalProperties: s.json() },
  );
