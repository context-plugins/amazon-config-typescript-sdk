import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutResourceConfigRequest = {
  /**
   * The type of the resource. The custom resource type must be registered with CloudFormation. You
   * cannot use the organization names “amzn”, “amazon”, “alexa”, “custom” with custom resource
   * types. It is the first part of the ResourceType up to the first ::.
   */
  resourceType: string;
  /** Version of the schema registered for the ResourceType in CloudFormation. */
  schemaVersionId: string;
  /** Unique identifier of the resource. */
  resourceId: string;
  /** Name of the resource. */
  resourceName?: string;
  /**
   * The configuration object of the resource in valid JSON format. It must match the schema
   * registered with CloudFormation. The configuration JSON must not exceed 64 KB.
   */
  configuration: string;
  /**
   * Tags associated with the resource. This field is not to be confused with the Amazon Web
   * Services-wide tag feature for Amazon Web Services resources. Tags for PutResourceConfig are
   * tags that you supply for the configuration items of your custom resources.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourceConfigRequestSchema: Schema<PutResourceConfigRequest> =
  s.object<PutResourceConfigRequest>(
    {
      resourceType: s.string(),
      schemaVersionId: s.string(),
      resourceId: s.string(),
      resourceName: s.optional(s.string()),
      configuration: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        resourceType: "ResourceType",
        schemaVersionId: "SchemaVersionId",
        resourceId: "ResourceId",
        resourceName: "ResourceName",
        configuration: "Configuration",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
