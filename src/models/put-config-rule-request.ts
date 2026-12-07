import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configRuleSchema, type ConfigRule } from "./config-rule.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutConfigRuleRequest = {
  configRule: ConfigRule;
  /** An array of tag object. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putConfigRuleRequestSchema: Schema<PutConfigRuleRequest> = s.object<PutConfigRuleRequest>(
  {
    configRule: configRuleSchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      configRule: "ConfigRule",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
