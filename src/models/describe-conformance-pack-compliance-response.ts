import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackRuleComplianceSchema,
  type ConformancePackRuleCompliance,
} from "./conformance-pack-rule-compliance.js";

export type DescribeConformancePackComplianceResponse = {
  /** Name of the conformance pack. */
  conformancePackName: string;
  /** Returns a list of ConformancePackRuleCompliance objects. */
  conformancePackRuleComplianceList: ConformancePackRuleCompliance[];
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConformancePackComplianceResponseSchema: Schema<DescribeConformancePackComplianceResponse> =
  s.object<DescribeConformancePackComplianceResponse>(
    {
      conformancePackName: s.string(),
      conformancePackRuleComplianceList: s.array(s.lazy(() => conformancePackRuleComplianceSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        conformancePackName: "ConformancePackName",
        conformancePackRuleComplianceList: "ConformancePackRuleComplianceList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
