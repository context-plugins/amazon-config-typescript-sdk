import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationContext = {
  /** A unique EvaluationContextIdentifier ID for an EvaluationContext. */
  evaluationContextIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationContextSchema: Schema<EvaluationContext> = s.object<EvaluationContext>(
  {
    evaluationContextIdentifier: s.optional(s.string()),
    _keysMap: {
      evaluationContextIdentifier: "EvaluationContextIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
