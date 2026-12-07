import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationRecorderSchema, type ConfigurationRecorder } from "./configuration-recorder.js";

export type DescribeConfigurationRecordersResponse = {
  /** A list that contains the descriptions of the specified configuration recorders. */
  configurationRecorders?: ConfigurationRecorder[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigurationRecordersResponseSchema: Schema<DescribeConfigurationRecordersResponse> =
  s.object<DescribeConfigurationRecordersResponse>(
    {
      configurationRecorders: s.optional(s.array(s.lazy(() => configurationRecorderSchema))),
      _keysMap: {
        configurationRecorders: "ConfigurationRecorders",
      },
    },
    { additionalProperties: s.json() },
  );
