import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  remediationExecutionStepSchema,
  type RemediationExecutionStep,
} from "./remediation-execution-step.js";
import { resourceKeySchema, type ResourceKey } from "./resource-key.js";
import { stateSchema, type State } from "./state.js";

export type RemediationExecutionStatus = {
  resourceKey?: ResourceKey;
  /** ENUM of the values. */
  state?: State;
  /** Details of every step. */
  stepDetails?: RemediationExecutionStep[];
  /** Start time when the remediation was executed. */
  invocationTime?: Date;
  /** The time when the remediation execution was last updated. */
  lastUpdatedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remediationExecutionStatusSchema: Schema<RemediationExecutionStatus> =
  s.object<RemediationExecutionStatus>(
    {
      resourceKey: s.optional(s.lazy(() => resourceKeySchema)),
      state: s.optional(s.lazy(() => stateSchema)),
      stepDetails: s.optional(s.array(s.lazy(() => remediationExecutionStepSchema))),
      invocationTime: s.optional(s.dateTime()),
      lastUpdatedTime: s.optional(s.dateTime()),
      _keysMap: {
        resourceKey: "ResourceKey",
        state: "State",
        stepDetails: "StepDetails",
        invocationTime: "InvocationTime",
        lastUpdatedTime: "LastUpdatedTime",
      },
    },
    { additionalProperties: s.json() },
  );
