import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutServiceLinkedConfigurationRecorderResponse = {
  /** The Amazon Resource Name (ARN) of the specified configuration recorder. */
  arn?: string;
  /**
   * The name of the specified configuration recorder. For service-linked configuration recorders,
   * Config automatically assigns a name that has the prefix "AWSConfigurationRecorderFor" to the
   * new service-linked configuration recorder.
   */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putServiceLinkedConfigurationRecorderResponseSchema: Schema<PutServiceLinkedConfigurationRecorderResponse> =
  s.object<PutServiceLinkedConfigurationRecorderResponse>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
