import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { organizationRuleStatusSchema, type OrganizationRuleStatus } from "./organization-rule-status.js";

export type OrganizationConfigRuleStatus = {
  /** The name that you assign to organization Config rule. */
  organizationConfigRuleName: string;
  /**
   * Indicates deployment status of an organization Config rule. When management account calls
   * PutOrganizationConfigRule action for the first time, Config rule status is created in all the
   * member accounts. When management account calls PutOrganizationConfigRule action for the second
   * time, Config rule status is updated in all the member accounts. Additionally, Config rule
   * status is updated when one or more member accounts join or leave an organization. Config rule
   * status is deleted when the management account deletes OrganizationConfigRule in all the member
   * accounts and disables service access for c
   */
  organizationRuleStatus: OrganizationRuleStatus;
  /**
   * An error code that is returned when organization Config rule creation or deletion has failed.
   */
  errorCode?: string;
  /**
   * An error message indicating that organization Config rule creation or deletion failed due to an
   * error.
   */
  errorMessage?: string;
  /** The timestamp of the last update. */
  lastUpdateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationConfigRuleStatusSchema: Schema<OrganizationConfigRuleStatus> =
  s.object<OrganizationConfigRuleStatus>(
    {
      organizationConfigRuleName: s.string(),
      organizationRuleStatus: organizationRuleStatusSchema,
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      lastUpdateTime: s.optional(s.dateTime()),
      _keysMap: {
        organizationConfigRuleName: "OrganizationConfigRuleName",
        organizationRuleStatus: "OrganizationRuleStatus",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
        lastUpdateTime: "LastUpdateTime",
      },
    },
    { additionalProperties: s.json() },
  );
