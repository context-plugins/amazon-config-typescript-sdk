import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type OrganizationConformancePackStatus = {
  /** The name that you assign to organization conformance pack. */
  organizationConformancePackName: string;
  /**
   * Indicates deployment status of an organization conformance pack. When management account calls
   * PutOrganizationConformancePack for the first time, conformance pack status is created in all
   * the member accounts. When management account calls PutOrganizationConformancePack for the
   * second time, conformance pack status is updated in all the member accounts. Additionally,
   * conformance pack status is updated when one or more member accounts join or leave an
   * organization. Conformance pack status is deleted when the management account deletes
   * OrganizationConformancePack in all the member accounts and dis
   */
  status: Status;
  /**
   * An error code that is returned when organization conformance pack creation or deletion has
   * failed in a member account.
   */
  errorCode?: string;
  /**
   * An error message indicating that organization conformance pack creation or deletion failed due
   * to an error.
   */
  errorMessage?: string;
  /** The timestamp of the last update. */
  lastUpdateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationConformancePackStatusSchema: Schema<OrganizationConformancePackStatus> =
  s.object<OrganizationConformancePackStatus>(
    {
      organizationConformancePackName: s.string(),
      status: statusSchema,
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      lastUpdateTime: s.optional(s.dateTime()),
      _keysMap: {
        organizationConformancePackName: "OrganizationConformancePackName",
        status: "Status",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
        lastUpdateTime: "LastUpdateTime",
      },
    },
    { additionalProperties: s.json() },
  );
