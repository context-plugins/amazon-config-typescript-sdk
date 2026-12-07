import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configRuleSchema, type ConfigRule } from "./config-rule.js";

export type DescribeConfigRulesResponse = {
  /** The details about your Config rules. */
  configRules?: ConfigRule[];
  /**
   * The string that you use in a subsequent request to get the next page of results in a paginated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigRulesResponseSchema: Schema<DescribeConfigRulesResponse> =
  s.object<DescribeConfigRulesResponse>(
    {
      configRules: s.optional(s.array(s.lazy(() => configRuleSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configRules: "ConfigRules",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
