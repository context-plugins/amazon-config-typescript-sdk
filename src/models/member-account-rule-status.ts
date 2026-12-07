import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates deployment status for Config rule in the member account. When management account calls
 * PutOrganizationConfigRule action for the first time, Config rule status is created in the member
 * account. When management account calls PutOrganizationConfigRule action for the second time,
 * Config rule status is updated in the member account. Config rule status is deleted when the
 * management account deletes OrganizationConfigRule and disables service access for
 * config-multiaccountsetup.amazonaws.com. Config sets the state of the rule to: CREATE_SUCCESSFUL
 * when Config rule has been created in the me
 */
export const MemberAccountRuleStatus = {
  CreateSuccessful: "CREATE_SUCCESSFUL",
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateFailed: "CREATE_FAILED",
  DeleteSuccessful: "DELETE_SUCCESSFUL",
  DeleteFailed: "DELETE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  UpdateSuccessful: "UPDATE_SUCCESSFUL",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type MemberAccountRuleStatus =
  | (typeof MemberAccountRuleStatus)[keyof typeof MemberAccountRuleStatus]
  | (string & {});

export const memberAccountRuleStatusSchema: EnumSchema<MemberAccountRuleStatus> =
  s.enumOf<MemberAccountRuleStatus>(MemberAccountRuleStatus);
