import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customPolicyDetailsSchema, type CustomPolicyDetails } from "./custom-policy-details.js";
import { ownerSchema, type Owner } from "./owner.js";
import { sourceDetailSchema, type SourceDetail } from "./source-detail.js";

export type Source = {
  /**
   * Indicates whether Amazon Web Services or the customer owns and manages the Config rule. Config
   * Managed Rules are predefined rules owned by Amazon Web Services. For more information, see
   * Config Managed Rules in the Config developer guide. Config Custom Rules are rules that you can
   * develop either with Guard (CUSTOM_POLICY) or Lambda (CUSTOM_LAMBDA). For more information, see
   * Config Custom Rules in the Config developer guide.
   */
  owner: Owner;
  /**
   * For Config Managed rules, a predefined identifier from a list. For example, IAM_PASSWORD_POLICY
   * is a managed rule. To reference a managed rule, see List of Config Managed Rules. For Config
   * Custom Lambda rules, the identifier is the Amazon Resource Name (ARN) of the rule's Lambda
   * function, such as arn:aws:lambda:us-east-2:123456789012:function:custom_rule_name. For Config
   * Custom Policy rules, this field will be ignored.
   */
  sourceIdentifier?: string;
  /**
   * Provides the source and the message types that cause Config to evaluate your Amazon Web
   * Services resources against a rule. It also provides the frequency with which you want Config to
   * run evaluations for the rule if the trigger type is periodic. If the owner is set to
   * CUSTOM_POLICY, the only acceptable values for the Config rule trigger message type are
   * ConfigurationItemChangeNotification and OversizedConfigurationItemChangeNotification.
   */
  sourceDetails?: SourceDetail[];
  customPolicyDetails?: CustomPolicyDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceSchema: Schema<Source> = s.object<Source>(
  {
    owner: ownerSchema,
    sourceIdentifier: s.optional(s.string()),
    sourceDetails: s.optional(s.array(s.lazy(() => sourceDetailSchema))),
    customPolicyDetails: s.optional(s.lazy(() => customPolicyDetailsSchema)),
    _keysMap: {
      owner: "Owner",
      sourceIdentifier: "SourceIdentifier",
      sourceDetails: "SourceDetails",
      customPolicyDetails: "CustomPolicyDetails",
    },
  },
  { additionalProperties: s.json() },
);
