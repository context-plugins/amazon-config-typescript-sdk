import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The valid status of the step. */
export const StateRemediationExecutionStep = {
  Succeeded: "SUCCEEDED",
  Pending: "PENDING",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
  Exited: "EXITED",
  Unknown: "UNKNOWN",
} as const;
export type StateRemediationExecutionStep =
  | (typeof StateRemediationExecutionStep)[keyof typeof StateRemediationExecutionStep]
  | (string & {});

export const stateRemediationExecutionStepSchema: EnumSchema<StateRemediationExecutionStep> =
  s.enumOf<StateRemediationExecutionStep>(StateRemediationExecutionStep);
