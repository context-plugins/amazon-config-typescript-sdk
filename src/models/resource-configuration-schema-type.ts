import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The schema type of the resource configuration. You can find the Resource type schema, or
 * CFN_RESOURCE_SCHEMA, in "Amazon Web Services public extensions" within the CloudFormation
 * registry or with the following CLI commmand: aws cloudformation describe-type --type-name
 * "AWS::S3::Bucket" --type RESOURCE. For more information, see Managing extensions through the
 * CloudFormation registry and Amazon Web Services resource and property types reference in the
 * CloudFormation User Guide.
 */
export const ResourceConfigurationSchemaType = {
  CfnResourceSchema: "CFN_RESOURCE_SCHEMA",
} as const;
export type ResourceConfigurationSchemaType =
  | (typeof ResourceConfigurationSchemaType)[keyof typeof ResourceConfigurationSchemaType]
  | (string & {});

export const resourceConfigurationSchemaTypeSchema: EnumSchema<ResourceConfigurationSchemaType> =
  s.enumOf<ResourceConfigurationSchemaType>(ResourceConfigurationSchemaType);
