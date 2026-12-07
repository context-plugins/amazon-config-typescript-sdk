import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lastStatusConfigurationRecorderStatusSchema,
  type LastStatusConfigurationRecorderStatus,
} from "./last-status-configuration-recorder-status.js";

export type ConfigurationRecorderStatus = {
  /** The Amazon Resource Name (ARN) of the configuration recorder. */
  arn?: string;
  /** The name of the configuration recorder. */
  name?: string;
  /** The time the recorder was last started. */
  lastStartTime?: Date;
  /** The time the recorder was last stopped. */
  lastStopTime?: Date;
  /** Specifies whether or not the recorder is currently recording. */
  recording?: boolean;
  /** The status of the latest recording event processed by the recorder. */
  lastStatus?: LastStatusConfigurationRecorderStatus;
  /** The latest error code from when the recorder last failed. */
  lastErrorCode?: string;
  /** The latest error message from when the recorder last failed. */
  lastErrorMessage?: string;
  /** The time of the latest change in status of an recording event processed by the recorder. */
  lastStatusChangeTime?: Date;
  /**
   * For service-linked configuration recorders, the service principal of the linked Amazon Web
   * Services service.
   */
  servicePrincipal?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationRecorderStatusSchema: Schema<ConfigurationRecorderStatus> =
  s.object<ConfigurationRecorderStatus>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      lastStartTime: s.optional(s.dateTime()),
      lastStopTime: s.optional(s.dateTime()),
      recording: s.optional(s.boolean()),
      lastStatus: s.optional(s.lazy(() => lastStatusConfigurationRecorderStatusSchema)),
      lastErrorCode: s.optional(s.string()),
      lastErrorMessage: s.optional(s.string()),
      lastStatusChangeTime: s.optional(s.dateTime()),
      servicePrincipal: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
