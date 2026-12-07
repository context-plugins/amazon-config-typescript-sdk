import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the Config rule is active or is currently being deleted by Config. It can also
 * indicate the evaluation status for the Config rule. Config sets the state of the rule to
 * EVALUATING temporarily after you use the StartConfigRulesEvaluation request to evaluate your
 * resources against the Config rule. Config sets the state of the rule to DELETING_RESULTS
 * temporarily after you use the DeleteEvaluationResults request to delete the current evaluation
 * results for the Config rule. Config temporarily sets the state of a rule to DELETING after you
 * use the DeleteConfigRule request to delete
 */
export const ConfigRuleState = {
  Active: "ACTIVE",
  Deleting: "DELETING",
  DeletingResults: "DELETING_RESULTS",
  Evaluating: "EVALUATING",
} as const;
export type ConfigRuleState = (typeof ConfigRuleState)[keyof typeof ConfigRuleState] | (string & {});

export const configRuleStateSchema: EnumSchema<ConfigRuleState> = s.enumOf<ConfigRuleState>(ConfigRuleState);
