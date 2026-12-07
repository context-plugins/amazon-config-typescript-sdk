import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceSummaryByResourceTypeSchema,
  type ComplianceSummaryByResourceType,
} from "./compliance-summary-by-resource-type.js";

export type GetComplianceSummaryByResourceTypeResponse = {
  /**
   * The number of resources that are compliant and the number that are noncompliant. If one or more
   * resource types were provided with the request, the numbers are returned for each resource type.
   * The maximum number returned is 100.
   */
  complianceSummariesByResourceType?: ComplianceSummaryByResourceType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComplianceSummaryByResourceTypeResponseSchema: Schema<GetComplianceSummaryByResourceTypeResponse> =
  s.object<GetComplianceSummaryByResourceTypeResponse>(
    {
      complianceSummariesByResourceType: s.optional(
        s.array(s.lazy(() => complianceSummaryByResourceTypeSchema)),
      ),
      _keysMap: {
        complianceSummariesByResourceType: "ComplianceSummariesByResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
