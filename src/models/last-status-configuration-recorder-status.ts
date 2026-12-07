import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the latest recording event processed by the recorder. */
export const LastStatusConfigurationRecorderStatus = {
  Pending: "Pending",
  Success: "Success",
  Failure: "Failure",
  NotApplicable: "NotApplicable",
} as const;
export type LastStatusConfigurationRecorderStatus =
  | (typeof LastStatusConfigurationRecorderStatus)[keyof typeof LastStatusConfigurationRecorderStatus]
  | (string & {});

export const lastStatusConfigurationRecorderStatusSchema: EnumSchema<LastStatusConfigurationRecorderStatus> =
  s.enumOf<LastStatusConfigurationRecorderStatus>(LastStatusConfigurationRecorderStatus);
