import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationModeSchema, type EvaluationMode } from "./evaluation-mode.js";

export type EvaluationResultQualifier = {
  /** The name of the Config rule that was used in the evaluation. */
  configRuleName?: string;
  /** The type of Amazon Web Services resource that was evaluated. */
  resourceType?: string;
  /** The ID of the evaluated Amazon Web Services resource. */
  resourceId?: string;
  /** The mode of an evaluation. The valid values are Detective or Proactive. */
  evaluationMode?: EvaluationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationResultQualifierSchema: Schema<EvaluationResultQualifier> =
  s.object<EvaluationResultQualifier>(
    {
      configRuleName: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      evaluationMode: s.optional(s.lazy(() => evaluationModeSchema)),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        resourceType: "ResourceType",
        resourceId: "ResourceId",
        evaluationMode: "EvaluationMode",
      },
    },
    { additionalProperties: s.json() },
  );
