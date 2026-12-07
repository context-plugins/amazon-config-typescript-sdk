import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceEvaluationFiltersSchema,
  type ResourceEvaluationFilters,
} from "./resource-evaluation-filters.js";

export type ListResourceEvaluationsRequest = {
  filters?: ResourceEvaluationFilters;
  /**
   * The maximum number of evaluations returned on each page. The default is 10. You cannot specify
   * a number greater than 100. If you specify 0, Config uses the default.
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

export const listResourceEvaluationsRequestSchema: Schema<ListResourceEvaluationsRequest> =
  s.object<ListResourceEvaluationsRequest>(
    {
      filters: s.optional(s.lazy(() => resourceEvaluationFiltersSchema)),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        filters: "Filters",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
