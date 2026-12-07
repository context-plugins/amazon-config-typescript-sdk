import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRemediationConfigurationRequest = {
  /** The name of the Config rule for which you want to delete remediation configuration. */
  configRuleName: string;
  /** The type of a resource. */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRemediationConfigurationRequestSchema: Schema<DeleteRemediationConfigurationRequest> =
  s.object<DeleteRemediationConfigurationRequest>(
    {
      configRuleName: s.string(),
      resourceType: s.optional(s.string()),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
