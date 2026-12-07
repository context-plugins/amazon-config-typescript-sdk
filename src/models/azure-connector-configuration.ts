import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AzureConnectorConfiguration = {
  /** The Azure tenant identifier. */
  tenantIdentifier: string;
  /** The Azure client identifier. */
  clientIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const azureConnectorConfigurationSchema: Schema<AzureConnectorConfiguration> =
  s.object<AzureConnectorConfiguration>(
    {
      tenantIdentifier: s.string(),
      clientIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
