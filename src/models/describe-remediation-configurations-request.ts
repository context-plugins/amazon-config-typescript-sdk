import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeRemediationConfigurationsRequest = {
  /** A list of Config rule names of remediation configurations for which you want details. */
  configRuleNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRemediationConfigurationsRequestSchema: Schema<DescribeRemediationConfigurationsRequest> =
  s.object<DescribeRemediationConfigurationsRequest>(
    {
      configRuleNames: s.array(s.string()),
      _keysMap: {
        configRuleNames: "ConfigRuleNames",
      },
    },
    { additionalProperties: s.json() },
  );
