import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceContributorCountSchema,
  type ComplianceContributorCount,
} from "./compliance-contributor-count.js";

export type ComplianceSummary = {
  compliantResourceCount?: ComplianceContributorCount;
  nonCompliantResourceCount?: ComplianceContributorCount;
  /** The time that Config created the compliance summary. */
  complianceSummaryTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const complianceSummarySchema: Schema<ComplianceSummary> = s.object<ComplianceSummary>(
  {
    compliantResourceCount: s.optional(s.lazy(() => complianceContributorCountSchema)),
    nonCompliantResourceCount: s.optional(s.lazy(() => complianceContributorCountSchema)),
    complianceSummaryTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      compliantResourceCount: "CompliantResourceCount",
      nonCompliantResourceCount: "NonCompliantResourceCount",
      complianceSummaryTimestamp: "ComplianceSummaryTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
