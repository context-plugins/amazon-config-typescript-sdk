import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recordingFrequencyRecordingModeOverrideSchema,
  type RecordingFrequencyRecordingModeOverride,
} from "./recording-frequency-recording-mode-override.js";
import {
  resourceTypeVariantRnfxzqSchema,
  type ResourceTypeVariantRnfxzq,
} from "./resource-type-variant-rnfxzq.js";

export type RecordingModeOverride = {
  /** A description that you provide for the override. */
  description?: string;
  /**
   * A comma-separated list that specifies which resource types Config includes in the override.
   * Daily recording cannot be specified for the following resource types:
   * AWS::Config::ResourceCompliance AWS::Config::ConformancePackCompliance
   * AWS::Config::ConfigurationRecorder
   */
  resourceTypes: ResourceTypeVariantRnfxzq[];
  /**
   * The recording frequency that will be applied to all the resource types specified in the
   * override. Continuous recording allows you to record configuration changes continuously whenever
   * a change occurs. Daily recording allows you to receive a configuration item (CI) representing
   * the most recent state of your resources over the last 24-hour period, only if it’s different
   * from the previous CI recorded. Firewall Manager depends on continuous recording to monitor your
   * resources. If you are using Firewall Manager, it is recommended that you set the recording
   * frequency to Continuous.
   */
  recordingFrequency: RecordingFrequencyRecordingModeOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordingModeOverrideSchema: Schema<RecordingModeOverride> = s.object<RecordingModeOverride>(
  {
    description: s.optional(s.string()),
    resourceTypes: s.array(s.lazy(() => resourceTypeVariantRnfxzqSchema)),
    recordingFrequency: recordingFrequencyRecordingModeOverrideSchema,
  },
  { additionalProperties: s.json() },
);
