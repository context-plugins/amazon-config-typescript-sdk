import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For service-linked configuration recorders that record resources from a third-party cloud service
 * provider, indicates the cloud service provider. Valid values: AZURE – The recorder records
 * resources from Microsoft Azure GCP – The recorder records resources from Google Cloud
 */
export const ProviderAwsConfigOperationsApi = {
  Azure: "AZURE",
  Gcp: "GCP",
} as const;
export type ProviderAwsConfigOperationsApi =
  | (typeof ProviderAwsConfigOperationsApi)[keyof typeof ProviderAwsConfigOperationsApi]
  | (string & {});

export const providerAwsConfigOperationsApiSchema: EnumSchema<ProviderAwsConfigOperationsApi> =
  s.enumOf<ProviderAwsConfigOperationsApi>(ProviderAwsConfigOperationsApi);
