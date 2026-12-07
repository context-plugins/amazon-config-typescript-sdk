import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutOrganizationConfigRuleResponse = {
  /** The Amazon Resource Name (ARN) of an organization Config rule. */
  organizationConfigRuleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putOrganizationConfigRuleResponseSchema: Schema<PutOrganizationConfigRuleResponse> =
  s.object<PutOrganizationConfigRuleResponse>(
    {
      organizationConfigRuleArn: s.optional(s.string()),
      _keysMap: {
        organizationConfigRuleArn: "OrganizationConfigRuleArn",
      },
    },
    { additionalProperties: s.json() },
  );
