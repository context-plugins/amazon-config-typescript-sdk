import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConformancePackComplianceScoresFilters = {
  /**
   * The names of the conformance packs whose compliance scores you want to include in the
   * conformance pack compliance score result set. You can include up to 25 conformance packs in the
   * ConformancePackNames array of strings, each with a character limit of 256 characters for the
   * conformance pack name.
   */
  conformancePackNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conformancePackComplianceScoresFiltersSchema: Schema<ConformancePackComplianceScoresFilters> =
  s.object<ConformancePackComplianceScoresFilters>(
    {
      conformancePackNames: s.array(s.string()),
      _keysMap: {
        conformancePackNames: "ConformancePackNames",
      },
    },
    { additionalProperties: s.json() },
  );
