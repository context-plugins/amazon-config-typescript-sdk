import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartResourceEvaluationResponse = {
  /** A unique ResourceEvaluationId that is associated with a single execution. */
  resourceEvaluationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startResourceEvaluationResponseSchema: Schema<StartResourceEvaluationResponse> =
  s.object<StartResourceEvaluationResponse>(
    {
      resourceEvaluationId: s.optional(s.string()),
      _keysMap: {
        resourceEvaluationId: "ResourceEvaluationId",
      },
    },
    { additionalProperties: s.json() },
  );
