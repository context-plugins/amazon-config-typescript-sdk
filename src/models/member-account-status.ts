import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberAccountRuleStatusSchema, type MemberAccountRuleStatus } from "./member-account-rule-status.js";

export type MemberAccountStatus = {
  /** The 12-digit account ID of a member account. */
  accountId: string;
  /** The name of Config rule deployed in the member account. */
  configRuleName: string;
  /**
   * Indicates deployment status for Config rule in the member account. When management account
   * calls PutOrganizationConfigRule action for the first time, Config rule status is created in the
   * member account. When management account calls PutOrganizationConfigRule action for the second
   * time, Config rule status is updated in the member account. Config rule status is deleted when
   * the management account deletes OrganizationConfigRule and disables service access for
   * config-multiaccountsetup.amazonaws.com. Config sets the state of the rule to: CREATE_SUCCESSFUL
   * when Config rule has been created in the me
   */
  memberAccountRuleStatus: MemberAccountRuleStatus;
  /**
   * An error code that is returned when Config rule creation or deletion failed in the member
   * account.
   */
  errorCode?: string;
  /**
   * An error message indicating that Config rule account creation or deletion has failed due to an
   * error in the member account.
   */
  errorMessage?: string;
  /** The timestamp of the last status update. */
  lastUpdateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberAccountStatusSchema: Schema<MemberAccountStatus> = s.object<MemberAccountStatus>(
  {
    accountId: s.string(),
    configRuleName: s.string(),
    memberAccountRuleStatus: memberAccountRuleStatusSchema,
    errorCode: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    lastUpdateTime: s.optional(s.dateTime()),
    _keysMap: {
      accountId: "AccountId",
      configRuleName: "ConfigRuleName",
      memberAccountRuleStatus: "MemberAccountRuleStatus",
      errorCode: "ErrorCode",
      errorMessage: "ErrorMessage",
      lastUpdateTime: "LastUpdateTime",
    },
  },
  { additionalProperties: s.json() },
);
