import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  maximumExecutionFrequencyOrganizationCustomRuleMetadataSchema,
  type MaximumExecutionFrequencyOrganizationCustomRuleMetadata,
} from "./maximum-execution-frequency-organization-custom-rule-metadata.js";
import {
  organizationConfigRuleTriggerTypeSchema,
  type OrganizationConfigRuleTriggerType,
} from "./organization-config-rule-trigger-type.js";

export type OrganizationCustomRuleMetadata = {
  /** The description that you provide for your organization Config rule. */
  description?: string;
  /** The lambda function ARN. */
  lambdaFunctionArn: string;
  /**
   * The type of notification that triggers Config to run an evaluation for a rule. You can specify
   * the following notification types: ConfigurationItemChangeNotification - Triggers an evaluation
   * when Config delivers a configuration item as a result of a resource change.
   * OversizedConfigurationItemChangeNotification - Triggers an evaluation when Config delivers an
   * oversized configuration item. Config may generate this notification type when a resource
   * changes and the notification exceeds the maximum size allowed by Amazon SNS.
   * ScheduledNotification - Triggers a periodic evaluation at the frequency sp
   */
  organizationConfigRuleTriggerTypes: OrganizationConfigRuleTriggerType[];
  /** A string, in JSON format, that is passed to your organization Config rule Lambda function. */
  inputParameters?: string;
  /**
   * The maximum frequency with which Config runs evaluations for a rule. Your custom rule is
   * triggered when Config delivers the configuration snapshot. For more information, see
   * ConfigSnapshotDeliveryProperties. By default, rules with a periodic trigger are evaluated every
   * 24 hours. To change the frequency, specify a valid value for the MaximumExecutionFrequency
   * parameter.
   */
  maximumExecutionFrequency?: MaximumExecutionFrequencyOrganizationCustomRuleMetadata;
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

export const organizationCustomRuleMetadataSchema: Schema<OrganizationCustomRuleMetadata> =
  s.object<OrganizationCustomRuleMetadata>(
    {
      description: s.optional(s.string()),
      lambdaFunctionArn: s.string(),
      organizationConfigRuleTriggerTypes: s.array(s.lazy(() => organizationConfigRuleTriggerTypeSchema)),
      inputParameters: s.optional(s.string()),
      maximumExecutionFrequency: s.optional(
        s.lazy(() => maximumExecutionFrequencyOrganizationCustomRuleMetadataSchema),
      ),
      resourceTypesScope: s.optional(s.array(s.string())),
      resourceIdScope: s.optional(s.string()),
      tagKeyScope: s.optional(s.string()),
      tagValueScope: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        lambdaFunctionArn: "LambdaFunctionArn",
        organizationConfigRuleTriggerTypes: "OrganizationConfigRuleTriggerTypes",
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
