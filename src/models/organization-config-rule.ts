import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationCustomPolicyRuleMetadataNoPolicySchema,
  type OrganizationCustomPolicyRuleMetadataNoPolicy,
} from "./organization-custom-policy-rule-metadata-no-policy.js";
import {
  organizationCustomRuleMetadataSchema,
  type OrganizationCustomRuleMetadata,
} from "./organization-custom-rule-metadata.js";
import {
  organizationManagedRuleMetadataSchema,
  type OrganizationManagedRuleMetadata,
} from "./organization-managed-rule-metadata.js";

export type OrganizationConfigRule = {
  /** The name that you assign to organization Config rule. */
  organizationConfigRuleName: string;
  /** Amazon Resource Name (ARN) of organization Config rule. */
  organizationConfigRuleArn: string;
  organizationManagedRuleMetadata?: OrganizationManagedRuleMetadata;
  organizationCustomRuleMetadata?: OrganizationCustomRuleMetadata;
  /** A comma-separated list of accounts excluded from organization Config rule. */
  excludedAccounts?: string[];
  /** The timestamp of the last update. */
  lastUpdateTime?: Date;
  organizationCustomPolicyRuleMetadata?: OrganizationCustomPolicyRuleMetadataNoPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationConfigRuleSchema: Schema<OrganizationConfigRule> = s.object<OrganizationConfigRule>(
  {
    organizationConfigRuleName: s.string(),
    organizationConfigRuleArn: s.string(),
    organizationManagedRuleMetadata: s.optional(s.lazy(() => organizationManagedRuleMetadataSchema)),
    organizationCustomRuleMetadata: s.optional(s.lazy(() => organizationCustomRuleMetadataSchema)),
    excludedAccounts: s.optional(s.array(s.string())),
    lastUpdateTime: s.optional(s.dateTime()),
    organizationCustomPolicyRuleMetadata: s.optional(
      s.lazy(() => organizationCustomPolicyRuleMetadataNoPolicySchema),
    ),
    _keysMap: {
      organizationConfigRuleName: "OrganizationConfigRuleName",
      organizationConfigRuleArn: "OrganizationConfigRuleArn",
      organizationManagedRuleMetadata: "OrganizationManagedRuleMetadata",
      organizationCustomRuleMetadata: "OrganizationCustomRuleMetadata",
      excludedAccounts: "ExcludedAccounts",
      lastUpdateTime: "LastUpdateTime",
      organizationCustomPolicyRuleMetadata: "OrganizationCustomPolicyRuleMetadata",
    },
  },
  { additionalProperties: s.json() },
);
