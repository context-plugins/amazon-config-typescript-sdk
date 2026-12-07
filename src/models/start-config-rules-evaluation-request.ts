import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartConfigRulesEvaluationRequest = {
  /** The list of names of Config rules that you want to run evaluations for. */
  configRuleNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startConfigRulesEvaluationRequestSchema: Schema<StartConfigRulesEvaluationRequest> =
  s.object<StartConfigRulesEvaluationRequest>(
    {
      configRuleNames: s.optional(s.array(s.string())),
      _keysMap: {
        configRuleNames: "ConfigRuleNames",
      },
    },
    { additionalProperties: s.json() },
  );
