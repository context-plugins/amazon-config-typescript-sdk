import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusEvaluationStatusSchema, type StatusEvaluationStatus } from "./status-evaluation-status.js";

export type EvaluationStatus = {
  /** The status of an execution. The valid values are In_Progress, Succeeded or Failed. */
  status: StatusEvaluationStatus;
  /** An explanation for failed execution status. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationStatusSchema: Schema<EvaluationStatus> = s.object<EvaluationStatus>(
  {
    status: statusEvaluationStatusSchema,
    failureReason: s.optional(s.string()),
    _keysMap: {
      status: "Status",
      failureReason: "FailureReason",
    },
  },
  { additionalProperties: s.json() },
);
