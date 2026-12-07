import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRetentionConfigurationRequest = {
  /** The name of the retention configuration to delete. */
  retentionConfigurationName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRetentionConfigurationRequestSchema: Schema<DeleteRetentionConfigurationRequest> =
  s.object<DeleteRetentionConfigurationRequest>(
    {
      retentionConfigurationName: s.string(),
      _keysMap: {
        retentionConfigurationName: "RetentionConfigurationName",
      },
    },
    { additionalProperties: s.json() },
  );
