import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the ConfigurationItems in scope for the configuration recorder are recorded for
 * free (INTERNAL) or if you are charged a service fee for recording (PAID).
 */
export const RecordingScopeConfigurationRecorderSummary = {
  Internal: "INTERNAL",
  Paid: "PAID",
} as const;
export type RecordingScopeConfigurationRecorderSummary =
  | (typeof RecordingScopeConfigurationRecorderSummary)[keyof typeof RecordingScopeConfigurationRecorderSummary]
  | (string & {});

export const recordingScopeConfigurationRecorderSummarySchema: EnumSchema<RecordingScopeConfigurationRecorderSummary> =
  s.enumOf<RecordingScopeConfigurationRecorderSummary>(RecordingScopeConfigurationRecorderSummary);
