import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { complianceSummarySchema, type ComplianceSummary } from "./compliance-summary.js";

export type ComplianceSummaryByResourceType = {
  /** The type of Amazon Web Services resource. */
  resourceType?: string;
  complianceSummary?: ComplianceSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const complianceSummaryByResourceTypeSchema: Schema<ComplianceSummaryByResourceType> =
  s.object<ComplianceSummaryByResourceType>(
    {
      resourceType: s.optional(s.string()),
      complianceSummary: s.optional(s.lazy(() => complianceSummarySchema)),
      _keysMap: {
        resourceType: "ResourceType",
        complianceSummary: "ComplianceSummary",
      },
    },
    { additionalProperties: s.json() },
  );
