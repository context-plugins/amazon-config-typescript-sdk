import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationContextSchema, type EvaluationContext } from "./evaluation-context.js";
import {
  evaluationModeStartResourceEvaluationRequestSchema,
  type EvaluationModeStartResourceEvaluationRequest,
} from "./evaluation-mode-start-resource-evaluation-request.js";
import { resourceDetailsSchema, type ResourceDetails } from "./resource-details.js";

export type StartResourceEvaluationRequest = {
  resourceDetails: ResourceDetails;
  evaluationContext?: EvaluationContext;
  /** The mode of an evaluation. The only valid value for this API is PROACTIVE. */
  evaluationMode: EvaluationModeStartResourceEvaluationRequest;
  /**
   * The timeout for an evaluation. The default is 900 seconds. You cannot specify a number greater
   * than 3600. If you specify 0, Config uses the default.
   */
  evaluationTimeout?: number;
  /**
   * A client token is a unique, case-sensitive string of up to 64 ASCII characters. To make an
   * idempotent API request using one of these actions, specify a client token in the request. Avoid
   * reusing the same client token for other API requests. If you retry a request that completed
   * successfully using the same client token and the same parameters, the retry succeeds without
   * performing any further actions. If you retry a successful request using the same client token,
   * but one or more of the parameters are different, other than the Region or Availability Zone,
   * the retry fails with an IdempotentParame
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startResourceEvaluationRequestSchema: Schema<StartResourceEvaluationRequest> =
  s.object<StartResourceEvaluationRequest>(
    {
      resourceDetails: resourceDetailsSchema,
      evaluationContext: s.optional(s.lazy(() => evaluationContextSchema)),
      evaluationMode: evaluationModeStartResourceEvaluationRequestSchema,
      evaluationTimeout: s.optional(s.int()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        resourceDetails: "ResourceDetails",
        evaluationContext: "EvaluationContext",
        evaluationMode: "EvaluationMode",
        evaluationTimeout: "EvaluationTimeout",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
