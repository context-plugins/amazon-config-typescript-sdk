import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type AggregateResourceIdentifier = {
  /** The 12-digit account ID of the source account. */
  sourceAccountId: string;
  /** The source region where data is aggregated. */
  sourceRegion: string;
  /** The ID of the Amazon Web Services resource. */
  resourceId: string;
  /** The type of the Amazon Web Services resource. */
  resourceType: ResourceType;
  /** The name of the Amazon Web Services resource. */
  resourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateResourceIdentifierSchema: Schema<AggregateResourceIdentifier> =
  s.object<AggregateResourceIdentifier>(
    {
      sourceAccountId: s.string(),
      sourceRegion: s.string(),
      resourceId: s.string(),
      resourceType: resourceTypeSchema,
      resourceName: s.optional(s.string()),
      _keysMap: {
        sourceAccountId: "SourceAccountId",
        sourceRegion: "SourceRegion",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        resourceName: "ResourceName",
      },
    },
    { additionalProperties: s.json() },
  );
