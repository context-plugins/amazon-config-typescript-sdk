import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationRecorderSchema, type ConfigurationRecorder } from "./configuration-recorder.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutConfigurationRecorderRequest = {
  configurationRecorder: ConfigurationRecorder;
  /**
   * The tags for the customer managed configuration recorder. Each tag consists of a key and an
   * optional value, both of which you define.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putConfigurationRecorderRequestSchema: Schema<PutConfigurationRecorderRequest> =
  s.object<PutConfigurationRecorderRequest>(
    {
      configurationRecorder: configurationRecorderSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        configurationRecorder: "ConfigurationRecorder",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
