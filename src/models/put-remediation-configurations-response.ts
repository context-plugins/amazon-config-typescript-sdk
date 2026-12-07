import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedRemediationBatchSchema, type FailedRemediationBatch } from "./failed-remediation-batch.js";

export type PutRemediationConfigurationsResponse = {
  /** Returns a list of failed remediation batch objects. */
  failedBatches?: FailedRemediationBatch[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRemediationConfigurationsResponseSchema: Schema<PutRemediationConfigurationsResponse> =
  s.object<PutRemediationConfigurationsResponse>(
    {
      failedBatches: s.optional(s.array(s.lazy(() => failedRemediationBatchSchema))),
      _keysMap: {
        failedBatches: "FailedBatches",
      },
    },
    { additionalProperties: s.json() },
  );
