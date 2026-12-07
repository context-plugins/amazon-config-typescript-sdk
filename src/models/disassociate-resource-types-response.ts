import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationRecorderSchema, type ConfigurationRecorder } from "./configuration-recorder.js";

export type DisassociateResourceTypesResponse = {
  configurationRecorder: ConfigurationRecorder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateResourceTypesResponseSchema: Schema<DisassociateResourceTypesResponse> =
  s.object<DisassociateResourceTypesResponse>(
    {
      configurationRecorder: configurationRecorderSchema,
      _keysMap: {
        configurationRecorder: "ConfigurationRecorder",
      },
    },
    { additionalProperties: s.json() },
  );
