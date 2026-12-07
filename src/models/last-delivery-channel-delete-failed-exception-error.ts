import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LastDeliveryChannelDeleteFailedExceptionError = {
  /** Error executing the command */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lastDeliveryChannelDeleteFailedExceptionErrorSchema: Schema<LastDeliveryChannelDeleteFailedExceptionError> =
  s.object<LastDeliveryChannelDeleteFailedExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
