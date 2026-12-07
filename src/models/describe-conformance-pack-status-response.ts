import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackStatusDetailSchema,
  type ConformancePackStatusDetail,
} from "./conformance-pack-status-detail.js";

export type DescribeConformancePackStatusResponse = {
  /** A list of ConformancePackStatusDetail objects. */
  conformancePackStatusDetails?: ConformancePackStatusDetail[];
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConformancePackStatusResponseSchema: Schema<DescribeConformancePackStatusResponse> =
  s.object<DescribeConformancePackStatusResponse>(
    {
      conformancePackStatusDetails: s.optional(s.array(s.lazy(() => conformancePackStatusDetailSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        conformancePackStatusDetails: "ConformancePackStatusDetails",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
