import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScopeConfiguration = {
  /**
   * The type of scope for the third-party cloud resources. Valid values include: tenant – Applies
   * to all resources in an Azure tenant subscription – Applies to resources in the Azure
   * subscriptions you specify organization – Applies to all resources in a Google Cloud
   * organization project – Applies to resources in the Google Cloud projects you specify
   */
  scopeType: string;
  /**
   * The list of specific scope values for the third-party cloud resources. For example, a list of
   * Azure subscription IDs, or a list of Google Cloud project IDs. Don't specify scopeValues when
   * scopeType is tenant or organization.
   */
  scopeValues?: string[];
  /**
   * Specifies whether to record resources from all supported regions for the third-party cloud
   * service provider.
   */
  allRegions: boolean;
  /**
   * The list of regions from the third-party cloud service provider to include when recording
   * resources. Used when allRegions is set to false.
   */
  includedRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scopeConfigurationSchema: Schema<ScopeConfiguration> = s.object<ScopeConfiguration>(
  {
    scopeType: s.string(),
    scopeValues: s.optional(s.array(s.string())),
    allRegions: s.boolean(),
    includedRegions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
