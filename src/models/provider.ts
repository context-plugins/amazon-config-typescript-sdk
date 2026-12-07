import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The third-party cloud service provider. Valid values: AZURE – The connector is for Microsoft
 * Azure GCP – The connector is for Google Cloud
 */
export const Provider = {
  Azure: "AZURE",
  Gcp: "GCP",
} as const;
export type Provider = (typeof Provider)[keyof typeof Provider] | (string & {});

export const providerSchema: EnumSchema<Provider> = s.enumOf<Provider>(Provider);
