import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates deployment status for conformance pack in a member account. When management account
 * calls PutOrganizationConformancePack action for the first time, conformance pack status is
 * created in the member account. When management account calls PutOrganizationConformancePack
 * action for the second time, conformance pack status is updated in the member account. Conformance
 * pack status is deleted when the management account deletes OrganizationConformancePack and
 * disables service access for config-multiaccountsetup.amazonaws.com. Config sets the state of the
 * conformance pack to: CREATE_SUCCESSFU
 */
export const StatusVariantXlhgkz = {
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
export type StatusVariantXlhgkz =
  | (typeof StatusVariantXlhgkz)[keyof typeof StatusVariantXlhgkz]
  | (string & {});

export const statusVariantXlhgkzSchema: EnumSchema<StatusVariantXlhgkz> =
  s.enumOf<StatusVariantXlhgkz>(StatusVariantXlhgkz);
