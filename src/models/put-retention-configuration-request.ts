import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutRetentionConfigurationRequest = {
  /**
   * Number of days Config stores your historical information. Currently, only applicable to the
   * configuration item history.
   */
  retentionPeriodInDays: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRetentionConfigurationRequestSchema: Schema<PutRetentionConfigurationRequest> =
  s.object<PutRetentionConfigurationRequest>(
    {
      retentionPeriodInDays: s.int(),
      _keysMap: {
        retentionPeriodInDays: "RetentionPeriodInDays",
      },
    },
    { additionalProperties: s.json() },
  );
