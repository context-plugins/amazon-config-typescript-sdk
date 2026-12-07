import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetConformancePackComplianceSummaryRequest = {
  /** Names of conformance packs. */
  conformancePackNames: string[];
  /** The maximum number of conformance packs returned on each page. */
  limit?: number;
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConformancePackComplianceSummaryRequestSchema: Schema<GetConformancePackComplianceSummaryRequest> =
  s.object<GetConformancePackComplianceSummaryRequest>(
    {
      conformancePackNames: s.array(s.string()),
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
