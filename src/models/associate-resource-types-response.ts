import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationRecorderSchema, type ConfigurationRecorder } from "./configuration-recorder.js";

export type AssociateResourceTypesResponse = {
  configurationRecorder: ConfigurationRecorder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateResourceTypesResponseSchema: Schema<AssociateResourceTypesResponse> =
  s.object<AssociateResourceTypesResponse>(
    {
      configurationRecorder: configurationRecorderSchema,
      _keysMap: {
        configurationRecorder: "ConfigurationRecorder",
      },
    },
    { additionalProperties: s.json() },
  );
