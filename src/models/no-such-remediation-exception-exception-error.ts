import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NoSuchRemediationExceptionExceptionError = {
  /** Error executing the command */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const noSuchRemediationExceptionExceptionErrorSchema: Schema<NoSuchRemediationExceptionExceptionError> =
  s.object<NoSuchRemediationExceptionExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
