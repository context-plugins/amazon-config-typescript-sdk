import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of an execution. The valid values are In_Progress, Succeeded or Failed. */
export const StatusEvaluationStatus = {
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
} as const;
export type StatusEvaluationStatus =
  | (typeof StatusEvaluationStatus)[keyof typeof StatusEvaluationStatus]
  | (string & {});

export const statusEvaluationStatusSchema: EnumSchema<StatusEvaluationStatus> =
  s.enumOf<StatusEvaluationStatus>(StatusEvaluationStatus);
