import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filters the results by RuleEvaluationVisibility. */
export const RuleEvaluationVisibilityDescribeConfigRulesFilters = {
  External: "EXTERNAL",
  Internal: "INTERNAL",
} as const;
export type RuleEvaluationVisibilityDescribeConfigRulesFilters =
  | (typeof RuleEvaluationVisibilityDescribeConfigRulesFilters)[keyof typeof RuleEvaluationVisibilityDescribeConfigRulesFilters]
  | (string & {});

export const ruleEvaluationVisibilityDescribeConfigRulesFiltersSchema: EnumSchema<RuleEvaluationVisibilityDescribeConfigRulesFilters> =
  s.enumOf<RuleEvaluationVisibilityDescribeConfigRulesFilters>(
    RuleEvaluationVisibilityDescribeConfigRulesFilters,
  );
