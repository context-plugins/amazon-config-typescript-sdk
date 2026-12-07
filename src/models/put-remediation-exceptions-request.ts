import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  remediationExceptionResourceKeySchema,
  type RemediationExceptionResourceKey,
} from "./remediation-exception-resource-key.js";

export type PutRemediationExceptionsRequest = {
  /** The name of the Config rule for which you want to create remediation exception. */
  configRuleName: string;
  /**
   * An exception list of resource exception keys to be processed with the current request. Config
   * adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource
   * keys.
   */
  resourceKeys: RemediationExceptionResourceKey[];
  /** The message contains an explanation of the exception. */
  message?: string;
  /** The exception is automatically deleted after the expiration date. */
  expirationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRemediationExceptionsRequestSchema: Schema<PutRemediationExceptionsRequest> =
  s.object<PutRemediationExceptionsRequest>(
    {
      configRuleName: s.string(),
      resourceKeys: s.array(s.lazy(() => remediationExceptionResourceKeySchema)),
      message: s.optional(s.string()),
      expirationTime: s.optional(s.dateTime()),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        resourceKeys: "ResourceKeys",
        message: "Message",
        expirationTime: "ExpirationTime",
      },
    },
    { additionalProperties: s.json() },
  );
