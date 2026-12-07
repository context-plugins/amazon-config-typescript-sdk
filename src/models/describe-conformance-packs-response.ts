import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conformancePackDetailSchema, type ConformancePackDetail } from "./conformance-pack-detail.js";

export type DescribeConformancePacksResponse = {
  /** Returns a list of ConformancePackDetail objects. */
  conformancePackDetails?: ConformancePackDetail[];
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConformancePacksResponseSchema: Schema<DescribeConformancePacksResponse> =
  s.object<DescribeConformancePacksResponse>(
    {
      conformancePackDetails: s.optional(s.array(s.lazy(() => conformancePackDetailSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        conformancePackDetails: "ConformancePackDetails",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
