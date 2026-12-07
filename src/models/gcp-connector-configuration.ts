import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GcpConnectorConfiguration = {
  /**
   * The ID of the Google Cloud organization that contains the connector's management project, which
   * is the project of the service account in serviceAccountEmail. Required if the management
   * project belongs to an organization. A connector needs an organization ID to record an entire
   * organization or more than one project. Omit it only if the management project doesn't belong to
   * an organization. In that case, the connector can record only the management project.
   */
  gcpOrganizationId?: string;
  /**
   * The email address of the Google Cloud service account that Config uses to access your Google
   * Cloud resources. The format is SERVICE_ACCOUNT_NAME@PROJECT_ID.iam.gserviceaccount.com. The
   * project that contains this service account is the connector's management project. If the
   * connector has no gcpOrganizationId, it can record only the management project.
   */
  serviceAccountEmail: string;
  /**
   * The full resource name of the Google Cloud workload identity pool provider that trusts Config.
   * The format is
   * projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL_ID/providers/PROVIDER_ID.
   */
  workloadIdentityPoolProvider: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gcpConnectorConfigurationSchema: Schema<GcpConnectorConfiguration> =
  s.object<GcpConnectorConfiguration>(
    {
      gcpOrganizationId: s.optional(s.string()),
      serviceAccountEmail: s.string(),
      workloadIdentityPoolProvider: s.string(),
    },
    { additionalProperties: s.json() },
  );
