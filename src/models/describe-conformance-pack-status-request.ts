import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeConformancePackStatusRequest = {
  /** Comma-separated list of conformance pack names. */
  conformancePackNames?: string[];
  /** The maximum number of conformance packs status returned on each page. */
  limit?: number;
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConformancePackStatusRequestSchema: Schema<DescribeConformancePackStatusRequest> =
  s.object<DescribeConformancePackStatusRequest>(
    {
      conformancePackNames: s.optional(s.array(s.string())),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        conformancePackNames: "ConformancePackNames",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
