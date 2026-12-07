import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeConfigRuleComplianceFiltersSchema,
  type ComplianceTypeConfigRuleComplianceFilters,
} from "./compliance-type-config-rule-compliance-filters.js";

export type ConfigRuleComplianceFilters = {
  /** The name of the Config rule. */
  configRuleName?: string;
  /**
   * The rule compliance status. For the ConfigRuleComplianceFilters data type, Config supports only
   * COMPLIANT and NON_COMPLIANT. Config does not support the NOT_APPLICABLE and the
   * INSUFFICIENT_DATA values.
   */
  complianceType?: ComplianceTypeConfigRuleComplianceFilters;
  /** The 12-digit account ID of the source account. */
  accountId?: string;
  /** The source region where the data is aggregated. */
  awsRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configRuleComplianceFiltersSchema: Schema<ConfigRuleComplianceFilters> =
  s.object<ConfigRuleComplianceFilters>(
    {
      configRuleName: s.optional(s.string()),
      complianceType: s.optional(s.lazy(() => complianceTypeConfigRuleComplianceFiltersSchema)),
      accountId: s.optional(s.string()),
      awsRegion: s.optional(s.string()),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        complianceType: "ComplianceType",
        accountId: "AccountId",
        awsRegion: "AwsRegion",
      },
    },
    { additionalProperties: s.json() },
  );
