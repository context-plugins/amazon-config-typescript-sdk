import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  remediationExceptionResourceKeySchema,
  type RemediationExceptionResourceKey,
} from "./remediation-exception-resource-key.js";

export type DeleteRemediationExceptionsRequest = {
  /**
   * The name of the Config rule for which you want to delete remediation exception configuration.
   */
  configRuleName: string;
  /**
   * An exception list of resource exception keys to be processed with the current request. Config
   * adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource
   * keys.
   */
  resourceKeys: RemediationExceptionResourceKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRemediationExceptionsRequestSchema: Schema<DeleteRemediationExceptionsRequest> =
  s.object<DeleteRemediationExceptionsRequest>(
    {
      configRuleName: s.string(),
      resourceKeys: s.array(s.lazy(() => remediationExceptionResourceKeySchema)),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        resourceKeys: "ResourceKeys",
      },
    },
    { additionalProperties: s.json() },
  );
