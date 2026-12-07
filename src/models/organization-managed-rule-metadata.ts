import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  maximumExecutionFrequencyOrganizationManagedRuleMetadataSchema,
  type MaximumExecutionFrequencyOrganizationManagedRuleMetadata,
} from "./maximum-execution-frequency-organization-managed-rule-metadata.js";

export type OrganizationManagedRuleMetadata = {
  /** The description that you provide for your organization Config rule. */
  description?: string;
  /**
   * For organization config managed rules, a predefined identifier from a list. For example,
   * IAM_PASSWORD_POLICY is a managed rule. To reference a managed rule, see Using Config managed
   * rules.
   */
  ruleIdentifier: string;
  /** A string, in JSON format, that is passed to your organization Config rule Lambda function. */
  inputParameters?: string;
  /**
   * The maximum frequency with which Config runs evaluations for a rule. This is for an Config
   * managed rule that is triggered at a periodic frequency. By default, rules with a periodic
   * trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the
   * MaximumExecutionFrequency parameter.
   */
  maximumExecutionFrequency?: MaximumExecutionFrequencyOrganizationManagedRuleMetadata;
  /** The type of the Amazon Web Services resource that was evaluated. */
  resourceTypesScope?: string[];
  /** The ID of the Amazon Web Services resource that was evaluated. */
  resourceIdScope?: string;
  /**
   * One part of a key-value pair that make up a tag. A key is a general label that acts like a
   * category for more specific tag values.
   */
  tagKeyScope?: string;
  /**
   * The optional part of a key-value pair that make up a tag. A value acts as a descriptor within a
   * tag category (key).
   */
  tagValueScope?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationManagedRuleMetadataSchema: Schema<OrganizationManagedRuleMetadata> =
  s.object<OrganizationManagedRuleMetadata>(
    {
      description: s.optional(s.string()),
      ruleIdentifier: s.string(),
      inputParameters: s.optional(s.string()),
      maximumExecutionFrequency: s.optional(
        s.lazy(() => maximumExecutionFrequencyOrganizationManagedRuleMetadataSchema),
      ),
      resourceTypesScope: s.optional(s.array(s.string())),
      resourceIdScope: s.optional(s.string()),
      tagKeyScope: s.optional(s.string()),
      tagValueScope: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        ruleIdentifier: "RuleIdentifier",
        inputParameters: "InputParameters",
        maximumExecutionFrequency: "MaximumExecutionFrequency",
        resourceTypesScope: "ResourceTypesScope",
        resourceIdScope: "ResourceIdScope",
        tagKeyScope: "TagKeyScope",
        tagValueScope: "TagValueScope",
      },
    },
    { additionalProperties: s.json() },
  );
