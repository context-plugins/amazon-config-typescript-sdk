import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantXlhgkzSchema, type StatusVariantXlhgkz } from "./status-variant-xlhgkz.js";

export type OrganizationConformancePackDetailedStatus = {
  /** The 12-digit account ID of a member account. */
  accountId: string;
  /** The name of conformance pack deployed in the member account. */
  conformancePackName: string;
  /**
   * Indicates deployment status for conformance pack in a member account. When management account
   * calls PutOrganizationConformancePack action for the first time, conformance pack status is
   * created in the member account. When management account calls PutOrganizationConformancePack
   * action for the second time, conformance pack status is updated in the member account.
   * Conformance pack status is deleted when the management account deletes
   * OrganizationConformancePack and disables service access for
   * config-multiaccountsetup.amazonaws.com. Config sets the state of the conformance pack to:
   * CREATE_SUCCESSFU
   */
  status: StatusVariantXlhgkz;
  /**
   * An error code that is returned when conformance pack creation or deletion failed in the member
   * account.
   */
  errorCode?: string;
  /**
   * An error message indicating that conformance pack account creation or deletion has failed due
   * to an error in the member account.
   */
  errorMessage?: string;
  /** The timestamp of the last status update. */
  lastUpdateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationConformancePackDetailedStatusSchema: Schema<OrganizationConformancePackDetailedStatus> =
  s.object<OrganizationConformancePackDetailedStatus>(
    {
      accountId: s.string(),
      conformancePackName: s.string(),
      status: statusVariantXlhgkzSchema,
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      lastUpdateTime: s.optional(s.dateTime()),
      _keysMap: {
        accountId: "AccountId",
        conformancePackName: "ConformancePackName",
        status: "Status",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
        lastUpdateTime: "LastUpdateTime",
      },
    },
    { additionalProperties: s.json() },
  );
