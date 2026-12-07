import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerSchema, type Provider } from "./provider.js";

export type ConnectorSummary = {
  /** The Amazon Resource Name (ARN) of the connector. */
  arn: string;
  /** The name of the connector. */
  name: string;
  /**
   * The third-party cloud service provider. Valid values: AZURE – The connector is for Microsoft
   * Azure GCP – The connector is for Google Cloud
   */
  provider: Provider;
  /** The Azure tenant identifier for the connector. Returned only for Azure connectors. */
  tenantIdentifier?: string;
  /**
   * The Google Cloud organization ID for the connector. Returned only for Google Cloud connectors.
   */
  gcpOrganizationId?: string;
  /**
   * The email address of the Google Cloud service account for the connector. Returned only for
   * Google Cloud connectors.
   */
  serviceAccountEmail?: string;
  /** The date and time that the connector was created. */
  createdTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorSummarySchema: Schema<ConnectorSummary> = s.object<ConnectorSummary>(
  {
    arn: s.string(),
    name: s.string(),
    provider: providerSchema,
    tenantIdentifier: s.optional(s.string()),
    gcpOrganizationId: s.optional(s.string()),
    serviceAccountEmail: s.optional(s.string()),
    createdTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
