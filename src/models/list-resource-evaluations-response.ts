import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceEvaluationSchema, type ResourceEvaluation } from "./resource-evaluation.js";

export type ListResourceEvaluationsResponse = {
  /** Returns a ResourceEvaluations object. */
  resourceEvaluations?: ResourceEvaluation[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourceEvaluationsResponseSchema: Schema<ListResourceEvaluationsResponse> =
  s.object<ListResourceEvaluationsResponse>(
    {
      resourceEvaluations: s.optional(s.array(s.lazy(() => resourceEvaluationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceEvaluations: "ResourceEvaluations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
