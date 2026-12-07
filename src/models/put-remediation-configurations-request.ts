import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  remediationConfigurationSchema,
  type RemediationConfiguration,
} from "./remediation-configuration.js";

export type PutRemediationConfigurationsRequest = {
  /** A list of remediation configuration objects. */
  remediationConfigurations: RemediationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRemediationConfigurationsRequestSchema: Schema<PutRemediationConfigurationsRequest> =
  s.object<PutRemediationConfigurationsRequest>(
    {
      remediationConfigurations: s.array(s.lazy(() => remediationConfigurationSchema)),
      _keysMap: {
        remediationConfigurations: "RemediationConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
