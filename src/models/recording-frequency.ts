import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The recording frequency that Config uses to record configuration changes for the resource. This
 * field only appears in the API response when DAILY recording is enabled for a resource type. If
 * this field is not present, CONTINUOUS recording is enabled for that resource type. For more
 * information on daily recording and continuous recording, see Recording Frequency in the Config
 * Developer Guide.
 */
export const RecordingFrequency = {
  Continuous: "CONTINUOUS",
  Daily: "DAILY",
} as const;
export type RecordingFrequency = (typeof RecordingFrequency)[keyof typeof RecordingFrequency] | (string & {});

export const recordingFrequencySchema: EnumSchema<RecordingFrequency> =
  s.enumOf<RecordingFrequency>(RecordingFrequency);
