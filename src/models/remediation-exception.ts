import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemediationException = {
  /** The name of the Config rule. */
  configRuleName: string;
  /** The type of a resource. */
  resourceType: string;
  /** The ID of the resource (for example., sg-xxxxxx). */
  resourceId: string;
  /** An explanation of an remediation exception. */
  message?: string;
  /** The time when the remediation exception will be deleted. */
  expirationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remediationExceptionSchema: Schema<RemediationException> = s.object<RemediationException>(
  {
    configRuleName: s.string(),
    resourceType: s.string(),
    resourceId: s.string(),
    message: s.optional(s.string()),
    expirationTime: s.optional(s.dateTime()),
    _keysMap: {
      configRuleName: "ConfigRuleName",
      resourceType: "ResourceType",
      resourceId: "ResourceId",
      message: "Message",
      expirationTime: "ExpirationTime",
    },
  },
  { additionalProperties: s.json() },
);
