import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetentionConfiguration = {
  /** The name of the retention configuration object. */
  name: string;
  /**
   * Number of days Config stores your historical information. Currently, only applicable to the
   * configuration item history.
   */
  retentionPeriodInDays: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retentionConfigurationSchema: Schema<RetentionConfiguration> = s.object<RetentionConfiguration>(
  {
    name: s.string(),
    retentionPeriodInDays: s.int(),
    _keysMap: {
      name: "Name",
      retentionPeriodInDays: "RetentionPeriodInDays",
    },
  },
  { additionalProperties: s.json() },
);
