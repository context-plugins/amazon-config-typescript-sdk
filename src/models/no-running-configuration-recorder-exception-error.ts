import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NoRunningConfigurationRecorderExceptionError = {
  /** Error executing the command */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noRunningConfigurationRecorderExceptionErrorSchema: Schema<NoRunningConfigurationRecorderExceptionError> =
  s.object<NoRunningConfigurationRecorderExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
