import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  maximumExecutionFrequencyVariantLqarmdSchema,
  type MaximumExecutionFrequencyVariantLqarmd,
} from "./maximum-execution-frequency-variant-lqarmd.js";
import {
  organizationConfigRuleTriggerTypeWithoutScheduledNotificationSchema,
  type OrganizationConfigRuleTriggerTypeWithoutScheduledNotification,
} from "./organization-config-rule-trigger-type-without-scheduled-notification.js";

export type OrganizationCustomPolicyRuleMetadata = {
  /** The description that you provide for your organization Config Custom Policy rule. */
  description?: string;
  /**
   * The type of notification that initiates Config to run an evaluation for a rule. For Config
   * Custom Policy rules, Config supports change-initiated notification types:
   * ConfigurationItemChangeNotification - Initiates an evaluation when Config delivers a
   * configuration item as a result of a resource change.
   * OversizedConfigurationItemChangeNotification - Initiates an evaluation when Config delivers an
   * oversized configuration item. Config may generate this notification type when a resource
   * changes and the notification exceeds the maximum size allowed by Amazon SNS.
   */
  organizationConfigRuleTriggerTypes?: OrganizationConfigRuleTriggerTypeWithoutScheduledNotification[];
  /** A string, in JSON format, that is passed to your organization Config Custom Policy rule. */
  inputParameters?: string;
  /**
   * The maximum frequency with which Config runs evaluations for a rule. Your Config Custom Policy
   * rule is triggered when Config delivers the configuration snapshot. For more information, see
   * ConfigSnapshotDeliveryProperties.
   */
  maximumExecutionFrequency?: MaximumExecutionFrequencyVariantLqarmd;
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
  /**
   * The runtime system for your organization Config Custom Policy rules. Guard is a policy-as-code
   * language that allows you to write policies that are enforced by Config Custom Policy rules. For
   * more information about Guard, see the Guard GitHub Repository.
   */
  policyRuntime: string;
  /** The policy definition containing the logic for your organization Config Custom Policy rule. */
  policyText: string;
  /**
   * A list of accounts that you can enable debug logging for your organization Config Custom Policy
   * rule. List is null when debug logging is enabled for all accounts.
   */
  debugLogDeliveryAccounts?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationCustomPolicyRuleMetadataSchema: Schema<OrganizationCustomPolicyRuleMetadata> =
  s.object<OrganizationCustomPolicyRuleMetadata>(
    {
      description: s.optional(s.string()),
      organizationConfigRuleTriggerTypes: s.optional(
        s.array(s.lazy(() => organizationConfigRuleTriggerTypeWithoutScheduledNotificationSchema)),
      ),
      inputParameters: s.optional(s.string()),
      maximumExecutionFrequency: s.optional(s.lazy(() => maximumExecutionFrequencyVariantLqarmdSchema)),
      resourceTypesScope: s.optional(s.array(s.string())),
      resourceIdScope: s.optional(s.string()),
      tagKeyScope: s.optional(s.string()),
      tagValueScope: s.optional(s.string()),
      policyRuntime: s.string(),
      policyText: s.string(),
      debugLogDeliveryAccounts: s.optional(s.array(s.string())),
      _keysMap: {
        description: "Description",
        organizationConfigRuleTriggerTypes: "OrganizationConfigRuleTriggerTypes",
        inputParameters: "InputParameters",
        maximumExecutionFrequency: "MaximumExecutionFrequency",
        resourceTypesScope: "ResourceTypesScope",
        resourceIdScope: "ResourceIdScope",
        tagKeyScope: "TagKeyScope",
        tagValueScope: "TagValueScope",
        policyRuntime: "PolicyRuntime",
        policyText: "PolicyText",
        debugLogDeliveryAccounts: "DebugLogDeliveryAccounts",
      },
    },
    { additionalProperties: s.json() },
  );
