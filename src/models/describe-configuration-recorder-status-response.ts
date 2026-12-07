import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationRecorderStatusSchema,
  type ConfigurationRecorderStatus,
} from "./configuration-recorder-status.js";

export type DescribeConfigurationRecorderStatusResponse = {
  /** A list that contains status of the specified recorders. */
  configurationRecordersStatus?: ConfigurationRecorderStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigurationRecorderStatusResponseSchema: Schema<DescribeConfigurationRecorderStatusResponse> =
  s.object<DescribeConfigurationRecorderStatusResponse>(
    {
      configurationRecordersStatus: s.optional(s.array(s.lazy(() => configurationRecorderStatusSchema))),
      _keysMap: {
        configurationRecordersStatus: "ConfigurationRecordersStatus",
      },
    },
    { additionalProperties: s.json() },
  );
