import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeVariantIhvuirSchema,
  type ComplianceTypeVariantIhvuir,
} from "./compliance-type-variant-ihvuir.js";

export type GetComplianceDetailsByResourceRequest = {
  /** The type of the Amazon Web Services resource for which you want compliance information. */
  resourceType?: string;
  /** The ID of the Amazon Web Services resource for which you want compliance information. */
  resourceId?: string;
  /**
   * Filters the results by compliance. INSUFFICIENT_DATA is a valid ComplianceType that is returned
   * when an Config rule cannot be evaluated. However, INSUFFICIENT_DATA cannot be used as a
   * ComplianceType for filtering results.
   */
  complianceTypes?: ComplianceTypeVariantIhvuir[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /**
   * The unique ID of Amazon Web Services resource execution for which you want to retrieve
   * evaluation results. You need to only provide either a ResourceEvaluationID or a ResourceID and
   * ResourceType.
   */
  resourceEvaluationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComplianceDetailsByResourceRequestSchema: Schema<GetComplianceDetailsByResourceRequest> =
  s.object<GetComplianceDetailsByResourceRequest>(
    {
      resourceType: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      complianceTypes: s.optional(s.array(s.lazy(() => complianceTypeVariantIhvuirSchema))),
      nextToken: s.optional(s.string()),
      resourceEvaluationId: s.optional(s.string()),
      _keysMap: {
        resourceType: "ResourceType",
        resourceId: "ResourceId",
        complianceTypes: "ComplianceTypes",
        nextToken: "NextToken",
        resourceEvaluationId: "ResourceEvaluationId",
      },
    },
    { additionalProperties: s.json() },
  );
