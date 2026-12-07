import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteConfigRuleRequest = {
  /** The name of the Config rule that you want to delete. */
  configRuleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConfigRuleRequestSchema: Schema<DeleteConfigRuleRequest> =
  s.object<DeleteConfigRuleRequest>(
    {
      configRuleName: s.string(),
      _keysMap: {
        configRuleName: "ConfigRuleName",
      },
    },
    { additionalProperties: s.json() },
  );
