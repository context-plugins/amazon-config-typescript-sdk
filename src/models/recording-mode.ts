import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recordingFrequencyRecordingModeSchema,
  type RecordingFrequencyRecordingMode,
} from "./recording-frequency-recording-mode.js";
import { recordingModeOverrideSchema, type RecordingModeOverride } from "./recording-mode-override.js";

export type RecordingMode = {
  /**
   * The default recording frequency that Config uses to record configuration changes. Daily
   * recording cannot be specified for the following resource types: AWS::Config::ResourceCompliance
   * AWS::Config::ConformancePackCompliance AWS::Config::ConfigurationRecorder For the allSupported
   * (ALL_SUPPORTED_RESOURCE_TYPES) recording strategy, these resource types will be set to
   * Continuous recording.
   */
  recordingFrequency: RecordingFrequencyRecordingMode;
  /**
   * An array of recordingModeOverride objects for you to specify your overrides for the recording
   * mode. The recordingModeOverride object in the recordingModeOverrides array consists of three
   * fields: a description, the new recordingFrequency, and an array of resourceTypes to override.
   */
  recordingModeOverrides?: RecordingModeOverride[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordingModeSchema: Schema<RecordingMode> = s.object<RecordingMode>(
  {
    recordingFrequency: recordingFrequencyRecordingModeSchema,
    recordingModeOverrides: s.optional(s.array(s.lazy(() => recordingModeOverrideSchema))),
  },
  { additionalProperties: s.json() },
);
