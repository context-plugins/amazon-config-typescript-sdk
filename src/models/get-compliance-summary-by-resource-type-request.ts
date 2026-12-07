import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetComplianceSummaryByResourceTypeRequest = {
  /**
   * Specify one or more resource types to get the number of resources that are compliant and the
   * number that are noncompliant for each resource type. For this request, you can specify an
   * Amazon Web Services resource type such as AWS::EC2::Instance. You can specify that the resource
   * type is an Amazon Web Services account by specifying AWS::::Account.
   */
  resourceTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComplianceSummaryByResourceTypeRequestSchema: Schema<GetComplianceSummaryByResourceTypeRequest> =
  s.object<GetComplianceSummaryByResourceTypeRequest>(
    {
      resourceTypes: s.optional(s.array(s.string())),
      _keysMap: {
        resourceTypes: "ResourceTypes",
      },
    },
    { additionalProperties: s.json() },
  );
