import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retentionConfigurationSchema, type RetentionConfiguration } from "./retention-configuration.js";

export type PutRetentionConfigurationResponse = {
  retentionConfiguration?: RetentionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRetentionConfigurationResponseSchema: Schema<PutRetentionConfigurationResponse> =
  s.object<PutRetentionConfigurationResponse>(
    {
      retentionConfiguration: s.optional(s.lazy(() => retentionConfigurationSchema)),
      _keysMap: {
        retentionConfiguration: "RetentionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
