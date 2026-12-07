import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeVariantIhvuirSchema,
  type ComplianceTypeVariantIhvuir,
} from "./compliance-type-variant-ihvuir.js";

export type DescribeComplianceByConfigRuleRequest = {
  /** Specify one or more Config rule names to filter the results by rule. */
  configRuleNames?: string[];
  /** Filters the results by compliance. */
  complianceTypes?: ComplianceTypeVariantIhvuir[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComplianceByConfigRuleRequestSchema: Schema<DescribeComplianceByConfigRuleRequest> =
  s.object<DescribeComplianceByConfigRuleRequest>(
    {
      configRuleNames: s.optional(s.array(s.string())),
      complianceTypes: s.optional(s.array(s.lazy(() => complianceTypeVariantIhvuirSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configRuleNames: "ConfigRuleNames",
        complianceTypes: "ComplianceTypes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
