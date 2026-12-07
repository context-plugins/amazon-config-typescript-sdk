import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConformancePackComplianceScore = {
  /**
   * Compliance score for the conformance pack. Conformance packs with no evaluation results will
   * have a compliance score of INSUFFICIENT_DATA.
   */
  score?: string;
  /** The name of the conformance pack. */
  conformancePackName?: string;
  /** The time that the conformance pack compliance score was last updated. */
  lastUpdatedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conformancePackComplianceScoreSchema: Schema<ConformancePackComplianceScore> =
  s.object<ConformancePackComplianceScore>(
    {
      score: s.optional(s.string()),
      conformancePackName: s.optional(s.string()),
      lastUpdatedTime: s.optional(s.dateTime()),
      _keysMap: {
        score: "Score",
        conformancePackName: "ConformancePackName",
        lastUpdatedTime: "LastUpdatedTime",
      },
    },
    { additionalProperties: s.json() },
  );
