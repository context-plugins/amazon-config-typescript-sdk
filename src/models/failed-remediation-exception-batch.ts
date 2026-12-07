import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { remediationExceptionSchema, type RemediationException } from "./remediation-exception.js";

export type FailedRemediationExceptionBatch = {
  /** Returns a failure message. For example, the auto-remediation has failed. */
  failureMessage?: string;
  /** Returns remediation exception resource key object of the failed items. */
  failedItems?: RemediationException[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedRemediationExceptionBatchSchema: Schema<FailedRemediationExceptionBatch> =
  s.object<FailedRemediationExceptionBatch>(
    {
      failureMessage: s.optional(s.string()),
      failedItems: s.optional(s.array(s.lazy(() => remediationExceptionSchema))),
      _keysMap: {
        failureMessage: "FailureMessage",
        failedItems: "FailedItems",
      },
    },
    { additionalProperties: s.json() },
  );
