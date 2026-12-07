import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateRemediationExecutionStepSchema,
  type StateRemediationExecutionStep,
} from "./state-remediation-execution-step.js";

export type RemediationExecutionStep = {
  /** The details of the step. */
  name?: string;
  /** The valid status of the step. */
  state?: StateRemediationExecutionStep;
  /** An error message if the step was interrupted during execution. */
  errorMessage?: string;
  /** The time when the step started. */
  startTime?: Date;
  /** The time when the step stopped. */
  stopTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remediationExecutionStepSchema: Schema<RemediationExecutionStep> =
  s.object<RemediationExecutionStep>(
    {
      name: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateRemediationExecutionStepSchema)),
      errorMessage: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      stopTime: s.optional(s.dateTime()),
      _keysMap: {
        name: "Name",
        state: "State",
        errorMessage: "ErrorMessage",
        startTime: "StartTime",
        stopTime: "StopTime",
      },
    },
    { additionalProperties: s.json() },
  );
