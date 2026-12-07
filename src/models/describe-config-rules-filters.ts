import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationModeSchema, type EvaluationMode } from "./evaluation-mode.js";
import {
  ruleEvaluationVisibilityDescribeConfigRulesFiltersSchema,
  type RuleEvaluationVisibilityDescribeConfigRulesFilters,
} from "./rule-evaluation-visibility-describe-config-rules-filters.js";

export type DescribeConfigRulesFilters = {
  /** The mode of an evaluation. The valid values are Detective or Proactive. */
  evaluationMode?: EvaluationMode;
  /** Filters the results by RuleEvaluationVisibility. */
  ruleEvaluationVisibility?: RuleEvaluationVisibilityDescribeConfigRulesFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigRulesFiltersSchema: Schema<DescribeConfigRulesFilters> =
  s.object<DescribeConfigRulesFilters>(
    {
      evaluationMode: s.optional(s.lazy(() => evaluationModeSchema)),
      ruleEvaluationVisibility: s.optional(
        s.lazy(() => ruleEvaluationVisibilityDescribeConfigRulesFiltersSchema),
      ),
      _keysMap: {
        evaluationMode: "EvaluationMode",
        ruleEvaluationVisibility: "RuleEvaluationVisibility",
      },
    },
    { additionalProperties: s.json() },
  );
