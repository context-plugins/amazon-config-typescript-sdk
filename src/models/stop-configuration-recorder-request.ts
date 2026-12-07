import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopConfigurationRecorderRequest = {
  /** The name of the customer managed configuration recorder that you want to stop. */
  configurationRecorderName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopConfigurationRecorderRequestSchema: Schema<StopConfigurationRecorderRequest> =
  s.object<StopConfigurationRecorderRequest>(
    {
      configurationRecorderName: s.string(),
      _keysMap: {
        configurationRecorderName: "ConfigurationRecorderName",
      },
    },
    { additionalProperties: s.json() },
  );
