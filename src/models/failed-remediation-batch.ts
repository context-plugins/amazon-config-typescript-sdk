import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  remediationConfigurationSchema,
  type RemediationConfiguration,
} from "./remediation-configuration.js";

export type FailedRemediationBatch = {
  /** Returns a failure message. For example, the resource is already compliant. */
  failureMessage?: string;
  /** Returns remediation configurations of the failed items. */
  failedItems?: RemediationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedRemediationBatchSchema: Schema<FailedRemediationBatch> = s.object<FailedRemediationBatch>(
  {
    failureMessage: s.optional(s.string()),
    failedItems: s.optional(s.array(s.lazy(() => remediationConfigurationSchema))),
    _keysMap: {
      failureMessage: "FailureMessage",
      failedItems: "FailedItems",
    },
  },
  { additionalProperties: s.json() },
);
