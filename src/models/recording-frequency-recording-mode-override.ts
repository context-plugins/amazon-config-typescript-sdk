import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The recording frequency that will be applied to all the resource types specified in the override.
 * Continuous recording allows you to record configuration changes continuously whenever a change
 * occurs. Daily recording allows you to receive a configuration item (CI) representing the most
 * recent state of your resources over the last 24-hour period, only if it’s different from the
 * previous CI recorded. Firewall Manager depends on continuous recording to monitor your resources.
 * If you are using Firewall Manager, it is recommended that you set the recording frequency to
 * Continuous.
 */
export const RecordingFrequencyRecordingModeOverride = {
  Continuous: "CONTINUOUS",
  Daily: "DAILY",
} as const;
export type RecordingFrequencyRecordingModeOverride =
  | (typeof RecordingFrequencyRecordingModeOverride)[keyof typeof RecordingFrequencyRecordingModeOverride]
  | (string & {});

export const recordingFrequencyRecordingModeOverrideSchema: EnumSchema<RecordingFrequencyRecordingModeOverride> =
  s.enumOf<RecordingFrequencyRecordingModeOverride>(RecordingFrequencyRecordingModeOverride);
