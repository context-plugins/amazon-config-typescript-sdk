import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether Amazon Web Services or the customer owns and manages the Config rule. Config
 * Managed Rules are predefined rules owned by Amazon Web Services. For more information, see Config
 * Managed Rules in the Config developer guide. Config Custom Rules are rules that you can develop
 * either with Guard (CUSTOM_POLICY) or Lambda (CUSTOM_LAMBDA). For more information, see Config
 * Custom Rules in the Config developer guide.
 */
export const Owner = {
  CustomLambda: "CUSTOM_LAMBDA",
  Aws: "AWS",
  CustomPolicy: "CUSTOM_POLICY",
} as const;
export type Owner = (typeof Owner)[keyof typeof Owner] | (string & {});

export const ownerSchema: EnumSchema<Owner> = s.enumOf<Owner>(Owner);
