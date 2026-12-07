import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedRemediationExceptionBatchSchema,
  type FailedRemediationExceptionBatch,
} from "./failed-remediation-exception-batch.js";

export type PutRemediationExceptionsResponse = {
  /**
   * Returns a list of failed remediation exceptions batch objects. Each object in the batch
   * consists of a list of failed items and failure messages.
   */
  failedBatches?: FailedRemediationExceptionBatch[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRemediationExceptionsResponseSchema: Schema<PutRemediationExceptionsResponse> =
  s.object<PutRemediationExceptionsResponse>(
    {
      failedBatches: s.optional(s.array(s.lazy(() => failedRemediationExceptionBatchSchema))),
      _keysMap: {
        failedBatches: "FailedBatches",
      },
    },
    { additionalProperties: s.json() },
  );
