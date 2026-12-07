import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeVariantIhvuirSchema,
  type ComplianceTypeVariantIhvuir,
} from "./compliance-type-variant-ihvuir.js";

export type DescribeComplianceByResourceRequest = {
  /**
   * The types of Amazon Web Services resources for which you want compliance information (for
   * example, AWS::EC2::Instance). For this operation, you can specify that the resource type is an
   * Amazon Web Services account by specifying AWS::::Account.
   */
  resourceType?: string;
  /**
   * The ID of the Amazon Web Services resource for which you want compliance information. You can
   * specify only one resource ID. If you specify a resource ID, you must also specify a type for
   * ResourceType.
   */
  resourceId?: string;
  /** Filters the results by compliance. */
  complianceTypes?: ComplianceTypeVariantIhvuir[];
  /**
   * The maximum number of evaluation results returned on each page. The default is 10. You cannot
   * specify a number greater than 100. If you specify 0, Config uses the default.
   */
  limit?: number;
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComplianceByResourceRequestSchema: Schema<DescribeComplianceByResourceRequest> =
  s.object<DescribeComplianceByResourceRequest>(
    {
      resourceType: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      complianceTypes: s.optional(s.array(s.lazy(() => complianceTypeVariantIhvuirSchema))),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceType: "ResourceType",
        resourceId: "ResourceId",
        complianceTypes: "ComplianceTypes",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
