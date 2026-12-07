import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  providerAwsConfigOperationsApiSchema,
  type ProviderAwsConfigOperationsApi,
} from "./provider-aws-config-operations-api.js";
import {
  recordingScopeConfigurationRecorderSummarySchema,
  type RecordingScopeConfigurationRecorderSummary,
} from "./recording-scope-configuration-recorder-summary.js";

export type ConfigurationRecorderSummary = {
  /** The Amazon Resource Name (ARN) of the configuration recorder. */
  arn: string;
  /** The name of the configuration recorder. */
  name: string;
  /**
   * For service-linked configuration recorders, indicates which Amazon Web Services service the
   * configuration recorder is linked to.
   */
  servicePrincipal?: string;
  /**
   * Indicates whether the ConfigurationItems in scope for the configuration recorder are recorded
   * for free (INTERNAL) or if you are charged a service fee for recording (PAID).
   */
  recordingScope: RecordingScopeConfigurationRecorderSummary;
  /**
   * For service-linked configuration recorders that record resources from a third-party cloud
   * service provider, indicates the cloud service provider. Valid values: AZURE – The recorder
   * records resources from Microsoft Azure GCP – The recorder records resources from Google Cloud
   */
  provider?: ProviderAwsConfigOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationRecorderSummarySchema: Schema<ConfigurationRecorderSummary> =
  s.object<ConfigurationRecorderSummary>(
    {
      arn: s.string(),
      name: s.string(),
      servicePrincipal: s.optional(s.string()),
      recordingScope: recordingScopeConfigurationRecorderSummarySchema,
      provider: s.optional(s.lazy(() => providerAwsConfigOperationsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
