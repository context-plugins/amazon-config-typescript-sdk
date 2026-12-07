import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceKeySchema, type ResourceKey } from "./resource-key.js";

export type StartRemediationExecutionResponse = {
  /** Returns a failure message. For example, the resource is already compliant. */
  failureMessage?: string;
  /** For resources that have failed to start execution, the API returns a resource key object. */
  failedItems?: ResourceKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startRemediationExecutionResponseSchema: Schema<StartRemediationExecutionResponse> =
  s.object<StartRemediationExecutionResponse>(
    {
      failureMessage: s.optional(s.string()),
      failedItems: s.optional(s.array(s.lazy(() => resourceKeySchema))),
      _keysMap: {
        failureMessage: "FailureMessage",
        failedItems: "FailedItems",
      },
    },
    { additionalProperties: s.json() },
  );
