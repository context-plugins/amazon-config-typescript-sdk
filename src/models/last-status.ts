import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the last attempted delivery. */
export const LastStatus = {
  Success: "Success",
  Failure: "Failure",
  NotApplicable: "Not_Applicable",
} as const;
export type LastStatus = (typeof LastStatus)[keyof typeof LastStatus] | (string & {});

export const lastStatusSchema: EnumSchema<LastStatus> = s.enumOf<LastStatus>(LastStatus);
