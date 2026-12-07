import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeOrganizationConformancePacksRequest = {
  /** The name that you assign to an organization conformance pack. */
  organizationConformancePackNames?: string[];
  /**
   * The maximum number of organization config packs returned on each page. If you do no specify a
   * number, Config uses the default. The default is 100.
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

export const describeOrganizationConformancePacksRequestSchema: Schema<DescribeOrganizationConformancePacksRequest> =
  s.object<DescribeOrganizationConformancePacksRequest>(
    {
      organizationConformancePackNames: s.optional(s.array(s.string())),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationConformancePackNames: "OrganizationConformancePackNames",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
