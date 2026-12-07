import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates deployment status of an organization Config rule. When management account calls
 * PutOrganizationConfigRule action for the first time, Config rule status is created in all the
 * member accounts. When management account calls PutOrganizationConfigRule action for the second
 * time, Config rule status is updated in all the member accounts. Additionally, Config rule status
 * is updated when one or more member accounts join or leave an organization. Config rule status is
 * deleted when the management account deletes OrganizationConfigRule in all the member accounts and
 * disables service access for c
 */
export const OrganizationRuleStatus = {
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
export type OrganizationRuleStatus =
  | (typeof OrganizationRuleStatus)[keyof typeof OrganizationRuleStatus]
  | (string & {});

export const organizationRuleStatusSchema: EnumSchema<OrganizationRuleStatus> =
  s.enumOf<OrganizationRuleStatus>(OrganizationRuleStatus);
