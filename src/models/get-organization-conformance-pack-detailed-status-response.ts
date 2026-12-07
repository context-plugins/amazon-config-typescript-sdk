import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationConformancePackDetailedStatusSchema,
  type OrganizationConformancePackDetailedStatus,
} from "./organization-conformance-pack-detailed-status.js";

export type GetOrganizationConformancePackDetailedStatusResponse = {
  /** A list of OrganizationConformancePackDetailedStatus objects. */
  organizationConformancePackDetailedStatuses?: OrganizationConformancePackDetailedStatus[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOrganizationConformancePackDetailedStatusResponseSchema: Schema<GetOrganizationConformancePackDetailedStatusResponse> =
  s.object<GetOrganizationConformancePackDetailedStatusResponse>(
    {
      organizationConformancePackDetailedStatuses: s.optional(
        s.array(s.lazy(() => organizationConformancePackDetailedStatusSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationConformancePackDetailedStatuses: "OrganizationConformancePackDetailedStatuses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
