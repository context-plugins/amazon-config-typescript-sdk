import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComplianceContributorCount = {
  /**
   * The number of Amazon Web Services resources or Config rules responsible for the current
   * compliance of the item.
   */
  cappedCount?: number;
  /** Indicates whether the maximum count is reached. */
  capExceeded?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const complianceContributorCountSchema: Schema<ComplianceContributorCount> =
  s.object<ComplianceContributorCount>(
    {
      cappedCount: s.optional(s.int()),
      capExceeded: s.optional(s.boolean()),
      _keysMap: {
        cappedCount: "CappedCount",
        capExceeded: "CapExceeded",
      },
    },
    { additionalProperties: s.json() },
  );
