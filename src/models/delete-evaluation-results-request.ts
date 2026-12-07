import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEvaluationResultsRequest = {
  /** The name of the Config rule for which you want to delete the evaluation results. */
  configRuleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEvaluationResultsRequestSchema: Schema<DeleteEvaluationResultsRequest> =
  s.object<DeleteEvaluationResultsRequest>(
    {
      configRuleName: s.string(),
      _keysMap: {
        configRuleName: "ConfigRuleName",
      },
    },
    { additionalProperties: s.json() },
  );
