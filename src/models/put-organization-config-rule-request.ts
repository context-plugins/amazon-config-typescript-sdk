import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationCustomPolicyRuleMetadataSchema,
  type OrganizationCustomPolicyRuleMetadata,
} from "./organization-custom-policy-rule-metadata.js";
import {
  organizationCustomRuleMetadataSchema,
  type OrganizationCustomRuleMetadata,
} from "./organization-custom-rule-metadata.js";
import {
  organizationManagedRuleMetadataSchema,
  type OrganizationManagedRuleMetadata,
} from "./organization-managed-rule-metadata.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutOrganizationConfigRuleRequest = {
  /** The name that you assign to an organization Config rule. */
  organizationConfigRuleName: string;
  organizationManagedRuleMetadata?: OrganizationManagedRuleMetadata;
  organizationCustomRuleMetadata?: OrganizationCustomRuleMetadata;
  /**
   * A comma-separated list of accounts that you want to exclude from an organization Config rule.
   */
  excludedAccounts?: string[];
  organizationCustomPolicyRuleMetadata?: OrganizationCustomPolicyRuleMetadata;
  /**
   * The tags for the organization Config rule. Each tag consists of a key and an optional value,
   * both of which you define.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putOrganizationConfigRuleRequestSchema: Schema<PutOrganizationConfigRuleRequest> =
  s.object<PutOrganizationConfigRuleRequest>(
    {
      organizationConfigRuleName: s.string(),
      organizationManagedRuleMetadata: s.optional(s.lazy(() => organizationManagedRuleMetadataSchema)),
      organizationCustomRuleMetadata: s.optional(s.lazy(() => organizationCustomRuleMetadataSchema)),
      excludedAccounts: s.optional(s.array(s.string())),
      organizationCustomPolicyRuleMetadata: s.optional(
        s.lazy(() => organizationCustomPolicyRuleMetadataSchema),
      ),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        organizationConfigRuleName: "OrganizationConfigRuleName",
        organizationManagedRuleMetadata: "OrganizationManagedRuleMetadata",
        organizationCustomRuleMetadata: "OrganizationCustomRuleMetadata",
        excludedAccounts: "ExcludedAccounts",
        organizationCustomPolicyRuleMetadata: "OrganizationCustomPolicyRuleMetadata",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
