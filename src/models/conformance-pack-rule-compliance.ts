import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeConformancePackRuleComplianceSchema,
  type ComplianceTypeConformancePackRuleCompliance,
} from "./compliance-type-conformance-pack-rule-compliance.js";

export type ConformancePackRuleCompliance = {
  /** Name of the Config rule. */
  configRuleName?: string;
  /** Compliance of the Config rule. */
  complianceType?: ComplianceTypeConformancePackRuleCompliance;
  /**
   * Controls for the conformance pack. A control is a process to prevent or detect problems while
   * meeting objectives. A control can align with a specific compliance regime or map to internal
   * controls defined by an organization.
   */
  controls?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conformancePackRuleComplianceSchema: Schema<ConformancePackRuleCompliance> =
  s.object<ConformancePackRuleCompliance>(
    {
      configRuleName: s.optional(s.string()),
      complianceType: s.optional(s.lazy(() => complianceTypeConformancePackRuleComplianceSchema)),
      controls: s.optional(s.array(s.string())),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        complianceType: "ComplianceType",
        controls: "Controls",
      },
    },
    { additionalProperties: s.json() },
  );
