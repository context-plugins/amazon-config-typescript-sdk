import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  remediationConfigurationSchema,
  type RemediationConfiguration,
} from "./remediation-configuration.js";

export type DescribeRemediationConfigurationsResponse = {
  /** Returns a remediation configuration object. */
  remediationConfigurations?: RemediationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRemediationConfigurationsResponseSchema: Schema<DescribeRemediationConfigurationsResponse> =
  s.object<DescribeRemediationConfigurationsResponse>(
    {
      remediationConfigurations: s.optional(s.array(s.lazy(() => remediationConfigurationSchema))),
      _keysMap: {
        remediationConfigurations: "RemediationConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
