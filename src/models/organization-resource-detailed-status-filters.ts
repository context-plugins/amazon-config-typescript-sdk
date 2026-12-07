import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantXlhgkzSchema, type StatusVariantXlhgkz } from "./status-variant-xlhgkz.js";

export type OrganizationResourceDetailedStatusFilters = {
  /** The 12-digit account ID of the member account within an organization. */
  accountId?: string;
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
  status?: StatusVariantXlhgkz;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationResourceDetailedStatusFiltersSchema: Schema<OrganizationResourceDetailedStatusFilters> =
  s.object<OrganizationResourceDetailedStatusFilters>(
    {
      accountId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusVariantXlhgkzSchema)),
      _keysMap: {
        accountId: "AccountId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
