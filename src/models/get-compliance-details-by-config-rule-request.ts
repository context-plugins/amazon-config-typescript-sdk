import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeVariantIhvuirSchema,
  type ComplianceTypeVariantIhvuir,
} from "./compliance-type-variant-ihvuir.js";

export type GetComplianceDetailsByConfigRuleRequest = {
  /** The name of the Config rule for which you want compliance information. */
  configRuleName: string;
  /**
   * Filters the results by compliance. INSUFFICIENT_DATA is a valid ComplianceType that is returned
   * when an Config rule cannot be evaluated. However, INSUFFICIENT_DATA cannot be used as a
   * ComplianceType for filtering results.
   */
  complianceTypes?: ComplianceTypeVariantIhvuir[];
  /**
   * The maximum number of evaluation results returned on each page. The default is 10. You cannot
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

export const getComplianceDetailsByConfigRuleRequestSchema: Schema<GetComplianceDetailsByConfigRuleRequest> =
  s.object<GetComplianceDetailsByConfigRuleRequest>(
    {
      configRuleName: s.string(),
      complianceTypes: s.optional(s.array(s.lazy(() => complianceTypeVariantIhvuirSchema))),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        complianceTypes: "ComplianceTypes",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
