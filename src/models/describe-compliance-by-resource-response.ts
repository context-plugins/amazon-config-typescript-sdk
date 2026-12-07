import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { complianceByResourceSchema, type ComplianceByResource } from "./compliance-by-resource.js";

export type DescribeComplianceByResourceResponse = {
  /**
   * Indicates whether the specified Amazon Web Services resource complies with all of the Config
   * rules that evaluate it.
   */
  complianceByResources?: ComplianceByResource[];
  /**
   * The string that you use in a subsequent request to get the next page of results in a paginated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComplianceByResourceResponseSchema: Schema<DescribeComplianceByResourceResponse> =
  s.object<DescribeComplianceByResourceResponse>(
    {
      complianceByResources: s.optional(s.array(s.lazy(() => complianceByResourceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        complianceByResources: "ComplianceByResources",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
