import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Scope = {
  /**
   * The resource types of only those Amazon Web Services resources that you want to trigger an
   * evaluation for the rule. You can only specify one type if you also specify a resource ID for
   * ComplianceResourceId.
   */
  complianceResourceTypes?: string[];
  /**
   * The tag key that is applied to only those Amazon Web Services resources that you want to
   * trigger an evaluation for the rule.
   */
  tagKey?: string;
  /**
   * The tag value applied to only those Amazon Web Services resources that you want to trigger an
   * evaluation for the rule. If you specify a value for TagValue, you must also specify a value for
   * TagKey.
   */
  tagValue?: string;
  /**
   * The ID of the only Amazon Web Services resource that you want to trigger an evaluation for the
   * rule. If you specify a resource ID, you must specify one resource type for
   * ComplianceResourceTypes.
   */
  complianceResourceId?: string;
  /**
   * The service principals of the Amazon Web Services services for the rule. The field is populated
   * only if the service-linked rule is created by a service. The field is empty if you create your
   * own rule.
   */
  servicePrincipals?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scopeSchema: Schema<Scope> = s.object<Scope>(
  {
    complianceResourceTypes: s.optional(s.array(s.string())),
    tagKey: s.optional(s.string()),
    tagValue: s.optional(s.string()),
    complianceResourceId: s.optional(s.string()),
    servicePrincipals: s.optional(s.array(s.string())),
    _keysMap: {
      complianceResourceTypes: "ComplianceResourceTypes",
      tagKey: "TagKey",
      tagValue: "TagValue",
      complianceResourceId: "ComplianceResourceId",
      servicePrincipals: "ServicePrincipals",
    },
  },
  { additionalProperties: s.json() },
);
