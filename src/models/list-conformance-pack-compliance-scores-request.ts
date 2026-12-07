import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackComplianceScoresFiltersSchema,
  type ConformancePackComplianceScoresFilters,
} from "./conformance-pack-compliance-scores-filters.js";
import { sortBySchema, type SortBy } from "./sort-by.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type ListConformancePackComplianceScoresRequest = {
  filters?: ConformancePackComplianceScoresFilters;
  /**
   * Determines the order in which conformance pack compliance scores are sorted. Either in
   * ascending or descending order. By default, conformance pack compliance scores are sorted in
   * alphabetical order by name of the conformance pack. Conformance pack compliance scores are
   * sorted in reverse alphabetical order if you enter DESCENDING. You can sort conformance pack
   * compliance scores by the numerical value of the compliance score by entering SCORE in the
   * SortBy action. When compliance scores are sorted by SCORE, conformance packs with a compliance
   * score of INSUFFICIENT_DATA will be last when sorting
   */
  sortOrder?: SortOrder;
  /**
   * Sorts your conformance pack compliance scores in either ascending or descending order,
   * depending on SortOrder. By default, conformance pack compliance scores are sorted in
   * alphabetical order by name of the conformance pack. Enter SCORE, to sort conformance pack
   * compliance scores by the numerical value of the compliance score.
   */
  sortBy?: SortBy;
  /** The maximum number of conformance pack compliance scores returned on each page. */
  limit?: number;
  /**
   * The nextToken string in a prior request that you can use to get the paginated response for the
   * next set of conformance pack compliance scores.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConformancePackComplianceScoresRequestSchema: Schema<ListConformancePackComplianceScoresRequest> =
  s.object<ListConformancePackComplianceScoresRequest>(
    {
      filters: s.optional(s.lazy(() => conformancePackComplianceScoresFiltersSchema)),
      sortOrder: s.optional(s.lazy(() => sortOrderSchema)),
      sortBy: s.optional(s.lazy(() => sortBySchema)),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        filters: "Filters",
        sortOrder: "SortOrder",
        sortBy: "SortBy",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
