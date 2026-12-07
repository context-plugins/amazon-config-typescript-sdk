import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationModeSchema, type EvaluationMode } from "./evaluation-mode.js";

export type ResourceEvaluation = {
  /** The ResourceEvaluationId of a evaluation. */
  resourceEvaluationId?: string;
  /** The mode of an evaluation. The valid values are Detective or Proactive. */
  evaluationMode?: EvaluationMode;
  /** The starting time of an execution. */
  evaluationStartTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceEvaluationSchema: Schema<ResourceEvaluation> = s.object<ResourceEvaluation>(
  {
    resourceEvaluationId: s.optional(s.string()),
    evaluationMode: s.optional(s.lazy(() => evaluationModeSchema)),
    evaluationStartTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      resourceEvaluationId: "ResourceEvaluationId",
      evaluationMode: "EvaluationMode",
      evaluationStartTimestamp: "EvaluationStartTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
