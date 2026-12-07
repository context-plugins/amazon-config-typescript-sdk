import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeVariantRnfxzqSchema,
  type ResourceTypeVariantRnfxzq,
} from "./resource-type-variant-rnfxzq.js";

export type AssociateResourceTypesRequest = {
  /** The Amazon Resource Name (ARN) of the specified configuration recorder. */
  configurationRecorderArn: string;
  /**
   * The list of resource types you want to add to the recording group of the specified
   * configuration recorder.
   */
  resourceTypes: ResourceTypeVariantRnfxzq[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateResourceTypesRequestSchema: Schema<AssociateResourceTypesRequest> =
  s.object<AssociateResourceTypesRequest>(
    {
      configurationRecorderArn: s.string(),
      resourceTypes: s.array(s.lazy(() => resourceTypeVariantRnfxzqSchema)),
      _keysMap: {
        configurationRecorderArn: "ConfigurationRecorderArn",
        resourceTypes: "ResourceTypes",
      },
    },
    { additionalProperties: s.json() },
  );
