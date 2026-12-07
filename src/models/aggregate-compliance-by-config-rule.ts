import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { complianceSchema, type Compliance } from "./compliance.js";

export type AggregateComplianceByConfigRule = {
  /** The name of the Config rule. */
  configRuleName?: string;
  compliance?: Compliance;
  /** The 12-digit account ID of the source account. */
  accountId?: string;
  /** The source region from where the data is aggregated. */
  awsRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateComplianceByConfigRuleSchema: Schema<AggregateComplianceByConfigRule> =
  s.object<AggregateComplianceByConfigRule>(
    {
      configRuleName: s.optional(s.string()),
      compliance: s.optional(s.lazy(() => complianceSchema)),
      accountId: s.optional(s.string()),
      awsRegion: s.optional(s.string()),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        compliance: "Compliance",
        accountId: "AccountId",
        awsRegion: "AwsRegion",
      },
    },
    { additionalProperties: s.json() },
  );
