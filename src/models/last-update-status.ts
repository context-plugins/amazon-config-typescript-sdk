import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters the last updated status type. Valid value FAILED indicates errors while moving data.
 * Valid value SUCCEEDED indicates the data was successfully moved. Valid value OUTDATED indicates
 * the data is not the most recent.
 */
export const LastUpdateStatus = {
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Outdated: "OUTDATED",
} as const;
export type LastUpdateStatus = (typeof LastUpdateStatus)[keyof typeof LastUpdateStatus] | (string & {});

export const lastUpdateStatusSchema: EnumSchema<LastUpdateStatus> =
  s.enumOf<LastUpdateStatus>(LastUpdateStatus);
