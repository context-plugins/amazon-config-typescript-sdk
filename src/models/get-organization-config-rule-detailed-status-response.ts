import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberAccountStatusSchema, type MemberAccountStatus } from "./member-account-status.js";

export type GetOrganizationConfigRuleDetailedStatusResponse = {
  /** A list of MemberAccountStatus objects. */
  organizationConfigRuleDetailedStatus?: MemberAccountStatus[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOrganizationConfigRuleDetailedStatusResponseSchema: Schema<GetOrganizationConfigRuleDetailedStatusResponse> =
  s.object<GetOrganizationConfigRuleDetailedStatusResponse>(
    {
      organizationConfigRuleDetailedStatus: s.optional(s.array(s.lazy(() => memberAccountStatusSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationConfigRuleDetailedStatus: "OrganizationConfigRuleDetailedStatus",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
