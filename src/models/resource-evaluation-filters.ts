import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationModeResourceEvaluationFiltersSchema,
  type EvaluationModeResourceEvaluationFilters,
} from "./evaluation-mode-resource-evaluation-filters.js";
import { timeWindowSchema, type TimeWindow } from "./time-window.js";

export type ResourceEvaluationFilters = {
  /**
   * Filters all resource evaluations results based on an evaluation mode. Currently, DECTECTIVE is
   * not supported as a valid value. Ignore other documentation stating otherwise.
   */
  evaluationMode?: EvaluationModeResourceEvaluationFilters;
  timeWindow?: TimeWindow;
  /** Filters evaluations for a given infrastructure deployment. For example: CFN Stack. */
  evaluationContextIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceEvaluationFiltersSchema: Schema<ResourceEvaluationFilters> =
  s.object<ResourceEvaluationFilters>(
    {
      evaluationMode: s.optional(s.lazy(() => evaluationModeResourceEvaluationFiltersSchema)),
      timeWindow: s.optional(s.lazy(() => timeWindowSchema)),
      evaluationContextIdentifier: s.optional(s.string()),
      _keysMap: {
        evaluationMode: "EvaluationMode",
        timeWindow: "TimeWindow",
        evaluationContextIdentifier: "EvaluationContextIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
