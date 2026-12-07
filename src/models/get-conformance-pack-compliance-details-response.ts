import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackEvaluationResultSchema,
  type ConformancePackEvaluationResult,
} from "./conformance-pack-evaluation-result.js";

export type GetConformancePackComplianceDetailsResponse = {
  /** Name of the conformance pack. */
  conformancePackName: string;
  /** Returns a list of ConformancePackEvaluationResult objects. */
  conformancePackRuleEvaluationResults?: ConformancePackEvaluationResult[];
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConformancePackComplianceDetailsResponseSchema: Schema<GetConformancePackComplianceDetailsResponse> =
  s.object<GetConformancePackComplianceDetailsResponse>(
    {
      conformancePackName: s.string(),
      conformancePackRuleEvaluationResults: s.optional(
        s.array(s.lazy(() => conformancePackEvaluationResultSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        conformancePackName: "ConformancePackName",
        conformancePackRuleEvaluationResults: "ConformancePackRuleEvaluationResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
