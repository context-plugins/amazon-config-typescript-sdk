import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceConfigurationSchemaTypeSchema,
  type ResourceConfigurationSchemaType,
} from "./resource-configuration-schema-type.js";

export type ResourceDetails = {
  /** A unique resource ID for an evaluation. */
  resourceId: string;
  /** The type of resource being evaluated. */
  resourceType: string;
  /** The resource definition to be evaluated as per the resource configuration schema type. */
  resourceConfiguration: string;
  /**
   * The schema type of the resource configuration. You can find the Resource type schema, or
   * CFN_RESOURCE_SCHEMA, in "Amazon Web Services public extensions" within the CloudFormation
   * registry or with the following CLI commmand: aws cloudformation describe-type --type-name
   * "AWS::S3::Bucket" --type RESOURCE. For more information, see Managing extensions through the
   * CloudFormation registry and Amazon Web Services resource and property types reference in the
   * CloudFormation User Guide.
   */
  resourceConfigurationSchemaType?: ResourceConfigurationSchemaType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDetailsSchema: Schema<ResourceDetails> = s.object<ResourceDetails>(
  {
    resourceId: s.string(),
    resourceType: s.string(),
    resourceConfiguration: s.string(),
    resourceConfigurationSchemaType: s.optional(s.lazy(() => resourceConfigurationSchemaTypeSchema)),
    _keysMap: {
      resourceId: "ResourceId",
      resourceType: "ResourceType",
      resourceConfiguration: "ResourceConfiguration",
      resourceConfigurationSchemaType: "ResourceConfigurationSchemaType",
    },
  },
  { additionalProperties: s.json() },
);
