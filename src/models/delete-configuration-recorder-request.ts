import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteConfigurationRecorderRequest = {
  /**
   * The name of the customer managed configuration recorder that you want to delete. You can
   * retrieve the name of your configuration recorders by using the DescribeConfigurationRecorders
   * operation.
   */
  configurationRecorderName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConfigurationRecorderRequestSchema: Schema<DeleteConfigurationRecorderRequest> =
  s.object<DeleteConfigurationRecorderRequest>(
    {
      configurationRecorderName: s.string(),
      _keysMap: {
        configurationRecorderName: "ConfigurationRecorderName",
      },
    },
    { additionalProperties: s.json() },
  );
