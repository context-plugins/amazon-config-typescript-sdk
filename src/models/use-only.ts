import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The recording strategy for the configuration recorder. If you set this option to
 * ALL_SUPPORTED_RESOURCE_TYPES, Config records configuration changes for all supported resource
 * types, excluding the global IAM resource types. You also must set the allSupported field of
 * RecordingGroup to true. When Config adds support for a new resource type, Config automatically
 * starts recording resources of that type. For a list of supported resource types, see Supported
 * Resource Types in the Config developer guide. If you set this option to
 * INCLUSION_BY_RESOURCE_TYPES, Config records configuration changes for o
 */
export const UseOnly = {
  AllSupportedResourceTypes: "ALL_SUPPORTED_RESOURCE_TYPES",
  InclusionByResourceTypes: "INCLUSION_BY_RESOURCE_TYPES",
  ExclusionByResourceTypes: "EXCLUSION_BY_RESOURCE_TYPES",
} as const;
export type UseOnly = (typeof UseOnly)[keyof typeof UseOnly] | (string & {});

export const useOnlySchema: EnumSchema<UseOnly> = s.enumOf<UseOnly>(UseOnly);
