import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackComplianceScoreSchema,
  type ConformancePackComplianceScore,
} from "./conformance-pack-compliance-score.js";

export type ListConformancePackComplianceScoresResponse = {
  /**
   * The nextToken string that you can use to get the next page of results in a paginated response.
   */
  nextToken?: string;
  /** A list of ConformancePackComplianceScore objects. */
  conformancePackComplianceScores: ConformancePackComplianceScore[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConformancePackComplianceScoresResponseSchema: Schema<ListConformancePackComplianceScoresResponse> =
  s.object<ListConformancePackComplianceScoresResponse>(
    {
      nextToken: s.optional(s.string()),
      conformancePackComplianceScores: s.array(s.lazy(() => conformancePackComplianceScoreSchema)),
      _keysMap: {
        nextToken: "NextToken",
        conformancePackComplianceScores: "ConformancePackComplianceScores",
      },
    },
    { additionalProperties: s.json() },
  );
