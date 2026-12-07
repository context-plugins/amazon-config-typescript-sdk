import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates deployment status of an organization conformance pack. When management account calls
 * PutOrganizationConformancePack for the first time, conformance pack status is created in all the
 * member accounts. When management account calls PutOrganizationConformancePack for the second
 * time, conformance pack status is updated in all the member accounts. Additionally, conformance
 * pack status is updated when one or more member accounts join or leave an organization.
 * Conformance pack status is deleted when the management account deletes
 * OrganizationConformancePack in all the member accounts and dis
 */
export const Status = {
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
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
