import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { complianceSchema, type Compliance } from "./compliance.js";

export type ComplianceByConfigRule = {
  /** The name of the Config rule. */
  configRuleName?: string;
  compliance?: Compliance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const complianceByConfigRuleSchema: Schema<ComplianceByConfigRule> = s.object<ComplianceByConfigRule>(
  {
    configRuleName: s.optional(s.string()),
    compliance: s.optional(s.lazy(() => complianceSchema)),
    _keysMap: {
      configRuleName: "ConfigRuleName",
      compliance: "Compliance",
    },
  },
  { additionalProperties: s.json() },
);
