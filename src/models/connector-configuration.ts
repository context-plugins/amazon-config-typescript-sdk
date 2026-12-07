import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  azureConnectorConfigurationSchema,
  type AzureConnectorConfiguration,
} from "./azure-connector-configuration.js";
import {
  gcpConnectorConfigurationSchema,
  type GcpConnectorConfiguration,
} from "./gcp-connector-configuration.js";

export type ConnectorConfiguration = {
  azure?: AzureConnectorConfiguration;
  gcp?: GcpConnectorConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorConfigurationSchema: Schema<ConnectorConfiguration> = s.object<ConnectorConfiguration>(
  {
    azure: s.optional(s.lazy(() => azureConnectorConfigurationSchema)),
    gcp: s.optional(s.lazy(() => gcpConnectorConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
