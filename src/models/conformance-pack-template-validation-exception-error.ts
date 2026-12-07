import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConformancePackTemplateValidationExceptionError = {
  /** Error executing the command */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conformancePackTemplateValidationExceptionErrorSchema: Schema<ConformancePackTemplateValidationExceptionError> =
  s.object<ConformancePackTemplateValidationExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
