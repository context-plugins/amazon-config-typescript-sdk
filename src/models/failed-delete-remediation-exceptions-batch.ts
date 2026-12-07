import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  remediationExceptionResourceKeySchema,
  type RemediationExceptionResourceKey,
} from "./remediation-exception-resource-key.js";

export type FailedDeleteRemediationExceptionsBatch = {
  /**
   * Returns a failure message for delete remediation exception. For example, Config creates an
   * exception due to an internal error.
   */
  failureMessage?: string;
  /** Returns remediation exception resource key object of the failed items. */
  failedItems?: RemediationExceptionResourceKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedDeleteRemediationExceptionsBatchSchema: Schema<FailedDeleteRemediationExceptionsBatch> =
  s.object<FailedDeleteRemediationExceptionsBatch>(
    {
      failureMessage: s.optional(s.string()),
      failedItems: s.optional(s.array(s.lazy(() => remediationExceptionResourceKeySchema))),
      _keysMap: {
        failureMessage: "FailureMessage",
        failedItems: "FailedItems",
      },
    },
    { additionalProperties: s.json() },
  );
