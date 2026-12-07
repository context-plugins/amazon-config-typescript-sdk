import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationConformancePackStatusSchema,
  type OrganizationConformancePackStatus,
} from "./organization-conformance-pack-status.js";

export type DescribeOrganizationConformancePackStatusesResponse = {
  /** A list of OrganizationConformancePackStatus objects. */
  organizationConformancePackStatuses?: OrganizationConformancePackStatus[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrganizationConformancePackStatusesResponseSchema: Schema<DescribeOrganizationConformancePackStatusesResponse> =
  s.object<DescribeOrganizationConformancePackStatusesResponse>(
    {
      organizationConformancePackStatuses: s.optional(
        s.array(s.lazy(() => organizationConformancePackStatusSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationConformancePackStatuses: "OrganizationConformancePackStatuses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
