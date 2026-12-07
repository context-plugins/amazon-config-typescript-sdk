import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalEvaluationSchema, type ExternalEvaluation } from "./external-evaluation.js";

export type PutExternalEvaluationRequest = {
  /** The name of the Config rule. */
  configRuleName: string;
  externalEvaluation: ExternalEvaluation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putExternalEvaluationRequestSchema: Schema<PutExternalEvaluationRequest> =
  s.object<PutExternalEvaluationRequest>(
    {
      configRuleName: s.string(),
      externalEvaluation: externalEvaluationSchema,
      _keysMap: {
        configRuleName: "ConfigRuleName",
        externalEvaluation: "ExternalEvaluation",
      },
    },
    { additionalProperties: s.json() },
  );
