import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeGetAggregateComplianceDetailsByConfigRuleRequestSchema,
  type ComplianceTypeGetAggregateComplianceDetailsByConfigRuleRequest,
} from "./compliance-type-get-aggregate-compliance-details-by-config-rule-request.js";

export type GetAggregateComplianceDetailsByConfigRuleRequest = {
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  /** The name of the Config rule for which you want compliance information. */
  configRuleName: string;
  /** The 12-digit account ID of the source account. */
  accountId: string;
  /** The source region from where the data is aggregated. */
  awsRegion: string;
  /**
   * The resource compliance status. For the GetAggregateComplianceDetailsByConfigRuleRequest data
   * type, Config supports only the COMPLIANT and NON_COMPLIANT. Config does not support the
   * NOT_APPLICABLE and INSUFFICIENT_DATA values.
   */
  complianceType?: ComplianceTypeGetAggregateComplianceDetailsByConfigRuleRequest;
  /**
   * The maximum number of evaluation results returned on each page. The default is 50. You cannot
   * specify a number greater than 100. If you specify 0, Config uses the default.
   */
  limit?: number;
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAggregateComplianceDetailsByConfigRuleRequestSchema: Schema<GetAggregateComplianceDetailsByConfigRuleRequest> =
  s.object<GetAggregateComplianceDetailsByConfigRuleRequest>(
    {
      configurationAggregatorName: s.string(),
      configRuleName: s.string(),
      accountId: s.string(),
      awsRegion: s.string(),
      complianceType: s.optional(
        s.lazy(() => complianceTypeGetAggregateComplianceDetailsByConfigRuleRequestSchema),
      ),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configurationAggregatorName: "ConfigurationAggregatorName",
        configRuleName: "ConfigRuleName",
        accountId: "AccountId",
        awsRegion: "AwsRegion",
        complianceType: "ComplianceType",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
