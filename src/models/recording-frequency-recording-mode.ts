import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The default recording frequency that Config uses to record configuration changes. Daily recording
 * cannot be specified for the following resource types: AWS::Config::ResourceCompliance
 * AWS::Config::ConformancePackCompliance AWS::Config::ConfigurationRecorder For the allSupported
 * (ALL_SUPPORTED_RESOURCE_TYPES) recording strategy, these resource types will be set to Continuous
 * recording.
 */
export const RecordingFrequencyRecordingMode = {
  Continuous: "CONTINUOUS",
  Daily: "DAILY",
} as const;
export type RecordingFrequencyRecordingMode =
  | (typeof RecordingFrequencyRecordingMode)[keyof typeof RecordingFrequencyRecordingMode]
  | (string & {});

export const recordingFrequencyRecordingModeSchema: EnumSchema<RecordingFrequencyRecordingMode> =
  s.enumOf<RecordingFrequencyRecordingMode>(RecordingFrequencyRecordingMode);
