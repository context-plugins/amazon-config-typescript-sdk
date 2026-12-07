import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourceEvaluationSummaryRequest = {
  /**
   * The unique ResourceEvaluationId of Amazon Web Services resource execution for which you want to
   * retrieve the evaluation summary.
   */
  resourceEvaluationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceEvaluationSummaryRequestSchema: Schema<GetResourceEvaluationSummaryRequest> =
  s.object<GetResourceEvaluationSummaryRequest>(
    {
      resourceEvaluationId: s.string(),
      _keysMap: {
        resourceEvaluationId: "ResourceEvaluationId",
      },
    },
    { additionalProperties: s.json() },
  );
