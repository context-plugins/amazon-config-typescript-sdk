import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configRuleStateSchema, type ConfigRuleState } from "./config-rule-state.js";
import {
  evaluationModeConfigurationSchema,
  type EvaluationModeConfiguration,
} from "./evaluation-mode-configuration.js";
import {
  maximumExecutionFrequencyConfigRuleSchema,
  type MaximumExecutionFrequencyConfigRule,
} from "./maximum-execution-frequency-config-rule.js";
import {
  ruleEvaluationVisibilitySchema,
  type RuleEvaluationVisibility,
} from "./rule-evaluation-visibility.js";
import { scopeSchema, type Scope } from "./scope.js";
import { sourceSchema, type Source } from "./source.js";

export type ConfigRule = {
  /**
   * The name that you assign to the Config rule. The name is required if you are adding a new rule.
   */
  configRuleName?: string;
  /** The Amazon Resource Name (ARN) of the Config rule. */
  configRuleArn?: string;
  /** The ID of the Config rule. */
  configRuleId?: string;
  /** The description that you provide for the Config rule. */
  description?: string;
  scope?: Scope;
  source: Source;
  /** A string, in JSON format, that is passed to the Config rule Lambda function. */
  inputParameters?: string;
  /**
   * The maximum frequency with which Config runs evaluations for a rule. You can specify a value
   * for MaximumExecutionFrequency when: This is for an Config managed rule that is triggered at a
   * periodic frequency. Your custom rule is triggered when Config delivers the configuration
   * snapshot. For more information, see ConfigSnapshotDeliveryProperties. By default, rules with a
   * periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value
   * for the MaximumExecutionFrequency parameter.
   */
  maximumExecutionFrequency?: MaximumExecutionFrequencyConfigRule;
  /**
   * Indicates whether the Config rule is active or is currently being deleted by Config. It can
   * also indicate the evaluation status for the Config rule. Config sets the state of the rule to
   * EVALUATING temporarily after you use the StartConfigRulesEvaluation request to evaluate your
   * resources against the Config rule. Config sets the state of the rule to DELETING_RESULTS
   * temporarily after you use the DeleteEvaluationResults request to delete the current evaluation
   * results for the Config rule. Config temporarily sets the state of a rule to DELETING after you
   * use the DeleteConfigRule request to delete
   */
  configRuleState?: ConfigRuleState;
  /**
   * Service principal name of the service that created the rule. The field is populated only if the
   * service-linked rule is created by a service. The field is empty if you create your own rule.
   */
  createdBy?: string;
  /**
   * The modes the Config rule can be evaluated in. The valid values are distinct objects. By
   * default, the value is Detective evaluation mode only.
   */
  evaluationModes?: EvaluationModeConfiguration[];
  /**
   * Indicates whether you can get Evaluations for the Config rule. You can get Evaluations for the
   * Amazon Web Services Config rule if this value is EXTERNAL. You cannot get Evaluations for the
   * Amazon Web Services Config rule if this value is INTERNAL.
   */
  ruleEvaluationVisibility?: RuleEvaluationVisibility;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configRuleSchema: Schema<ConfigRule> = s.object<ConfigRule>(
  {
    configRuleName: s.optional(s.string()),
    configRuleArn: s.optional(s.string()),
    configRuleId: s.optional(s.string()),
    description: s.optional(s.string()),
    scope: s.optional(s.lazy(() => scopeSchema)),
    source: sourceSchema,
    inputParameters: s.optional(s.string()),
    maximumExecutionFrequency: s.optional(s.lazy(() => maximumExecutionFrequencyConfigRuleSchema)),
    configRuleState: s.optional(s.lazy(() => configRuleStateSchema)),
    createdBy: s.optional(s.string()),
    evaluationModes: s.optional(s.array(s.lazy(() => evaluationModeConfigurationSchema))),
    ruleEvaluationVisibility: s.optional(s.lazy(() => ruleEvaluationVisibilitySchema)),
    _keysMap: {
      configRuleName: "ConfigRuleName",
      configRuleArn: "ConfigRuleArn",
      configRuleId: "ConfigRuleId",
      description: "Description",
      scope: "Scope",
      source: "Source",
      inputParameters: "InputParameters",
      maximumExecutionFrequency: "MaximumExecutionFrequency",
      configRuleState: "ConfigRuleState",
      createdBy: "CreatedBy",
      evaluationModes: "EvaluationModes",
      ruleEvaluationVisibility: "RuleEvaluationVisibility",
    },
  },
  { additionalProperties: s.json() },
);
