import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateComplianceByConformancePackSchema,
  type AggregateComplianceByConformancePack,
} from "./aggregate-compliance-by-conformance-pack.js";

export type DescribeAggregateComplianceByConformancePacksResponse = {
  /** Returns the AggregateComplianceByConformancePack object. */
  aggregateComplianceByConformancePacks?: AggregateComplianceByConformancePack[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAggregateComplianceByConformancePacksResponseSchema: Schema<DescribeAggregateComplianceByConformancePacksResponse> =
  s.object<DescribeAggregateComplianceByConformancePacksResponse>(
    {
      aggregateComplianceByConformancePacks: s.optional(
        s.array(s.lazy(() => aggregateComplianceByConformancePackSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        aggregateComplianceByConformancePacks: "AggregateComplianceByConformancePacks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
