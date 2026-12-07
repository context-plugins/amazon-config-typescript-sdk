import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdempotentParameterMismatch = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idempotentParameterMismatchSchema: Schema<IdempotentParameterMismatch> =
  s.object<IdempotentParameterMismatch>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
