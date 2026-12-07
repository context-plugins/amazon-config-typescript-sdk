import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedDeleteRemediationExceptionsBatchSchema,
  type FailedDeleteRemediationExceptionsBatch,
} from "./failed-delete-remediation-exceptions-batch.js";

export type DeleteRemediationExceptionsResponse = {
  /**
   * Returns a list of failed delete remediation exceptions batch objects. Each object in the batch
   * consists of a list of failed items and failure messages.
   */
  failedBatches?: FailedDeleteRemediationExceptionsBatch[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRemediationExceptionsResponseSchema: Schema<DeleteRemediationExceptionsResponse> =
  s.object<DeleteRemediationExceptionsResponse>(
    {
      failedBatches: s.optional(s.array(s.lazy(() => failedDeleteRemediationExceptionsBatchSchema))),
      _keysMap: {
        failedBatches: "FailedBatches",
      },
    },
    { additionalProperties: s.json() },
  );
