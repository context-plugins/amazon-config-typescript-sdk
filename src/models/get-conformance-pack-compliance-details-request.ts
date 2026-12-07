import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackEvaluationFiltersSchema,
  type ConformancePackEvaluationFilters,
} from "./conformance-pack-evaluation-filters.js";

export type GetConformancePackComplianceDetailsRequest = {
  /** Name of the conformance pack. */
  conformancePackName: string;
  filters?: ConformancePackEvaluationFilters;
  /**
   * The maximum number of evaluation results returned on each page. If you do no specify a number,
   * Config uses the default. The default is 100.
   */
  limit?: number;
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConformancePackComplianceDetailsRequestSchema: Schema<GetConformancePackComplianceDetailsRequest> =
  s.object<GetConformancePackComplianceDetailsRequest>(
    {
      conformancePackName: s.string(),
      filters: s.optional(s.lazy(() => conformancePackEvaluationFiltersSchema)),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        conformancePackName: "ConformancePackName",
        filters: "Filters",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
