import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberAccountRuleStatusSchema, type MemberAccountRuleStatus } from "./member-account-rule-status.js";

export type StatusDetailFilters = {
  /** The 12-digit account ID of the member account within an organization. */
  accountId?: string;
  /**
   * Indicates deployment status for Config rule in the member account. When management account
   * calls PutOrganizationConfigRule action for the first time, Config rule status is created in the
   * member account. When management account calls PutOrganizationConfigRule action for the second
   * time, Config rule status is updated in the member account. Config rule status is deleted when
   * the management account deletes OrganizationConfigRule and disables service access for
   * config-multiaccountsetup.amazonaws.com. Config sets the state of the rule to: CREATE_SUCCESSFUL
   * when Config rule has been created in the me
   */
  memberAccountRuleStatus?: MemberAccountRuleStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusDetailFiltersSchema: Schema<StatusDetailFilters> = s.object<StatusDetailFilters>(
  {
    accountId: s.optional(s.string()),
    memberAccountRuleStatus: s.optional(s.lazy(() => memberAccountRuleStatusSchema)),
    _keysMap: {
      accountId: "AccountId",
      memberAccountRuleStatus: "MemberAccountRuleStatus",
    },
  },
  { additionalProperties: s.json() },
);
