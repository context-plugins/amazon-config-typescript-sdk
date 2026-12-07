import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackComplianceSummarySchema,
  type ConformancePackComplianceSummary,
} from "./conformance-pack-compliance-summary.js";

export type GetConformancePackComplianceSummaryResponse = {
  /** A list of ConformancePackComplianceSummary objects. */
  conformancePackComplianceSummaryList?: ConformancePackComplianceSummary[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConformancePackComplianceSummaryResponseSchema: Schema<GetConformancePackComplianceSummaryResponse> =
  s.object<GetConformancePackComplianceSummaryResponse>(
    {
      conformancePackComplianceSummaryList: s.optional(
        s.array(s.lazy(() => conformancePackComplianceSummarySchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        conformancePackComplianceSummaryList: "ConformancePackComplianceSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
