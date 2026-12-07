import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const UpdateStatus = {
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Outdated: "OUTDATED",
} as const;
export type UpdateStatus = (typeof UpdateStatus)[keyof typeof UpdateStatus] | (string & {});

export const updateStatusSchema: EnumSchema<UpdateStatus> = s.enumOf<UpdateStatus>(UpdateStatus);
