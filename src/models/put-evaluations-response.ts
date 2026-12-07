import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationSchema, type Evaluation } from "./evaluation.js";

export type PutEvaluationsResponse = {
  /** Requests that failed because of a client or server error. */
  failedEvaluations?: Evaluation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEvaluationsResponseSchema: Schema<PutEvaluationsResponse> = s.object<PutEvaluationsResponse>(
  {
    failedEvaluations: s.optional(s.array(s.lazy(() => evaluationSchema))),
    _keysMap: {
      failedEvaluations: "FailedEvaluations",
    },
  },
  { additionalProperties: s.json() },
);
