import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationConformancePackSchema,
  type OrganizationConformancePack,
} from "./organization-conformance-pack.js";

export type DescribeOrganizationConformancePacksResponse = {
  /** Returns a list of OrganizationConformancePacks objects. */
  organizationConformancePacks?: OrganizationConformancePack[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrganizationConformancePacksResponseSchema: Schema<DescribeOrganizationConformancePacksResponse> =
  s.object<DescribeOrganizationConformancePacksResponse>(
    {
      organizationConformancePacks: s.optional(s.array(s.lazy(() => organizationConformancePackSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationConformancePacks: "OrganizationConformancePacks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
