import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exclusionByResourceTypesSchema,
  type ExclusionByResourceTypes,
} from "./exclusion-by-resource-types.js";
import { recordingStrategySchema, type RecordingStrategy } from "./recording-strategy.js";
import {
  resourceTypeVariantRnfxzqSchema,
  type ResourceTypeVariantRnfxzq,
} from "./resource-type-variant-rnfxzq.js";

export type RecordingGroup = {
  /**
   * Specifies whether Config records configuration changes for all supported resource types,
   * excluding the global IAM resource types. If you set this field to true, when Config adds
   * support for a new resource type, Config starts recording resources of that type automatically.
   * If you set this field to true, you cannot enumerate specific resource types to record in the
   * resourceTypes field of RecordingGroup, or to exclude in the resourceTypes field of
   * ExclusionByResourceTypes. Region availability Check Resource Coverage by Region Availability to
   * see if a resource type is supported in the Amazon Web S
   */
  allSupported?: boolean;
  /**
   * This option is a bundle which only applies to the global IAM resource types: IAM users, groups,
   * roles, and customer managed policies. These global IAM resource types can only be recorded by
   * Config in Regions where Config was available before February 2022. You cannot be record the
   * global IAM resouce types in Regions supported by Config after February 2022. For a list of
   * those Regions, see Recording Amazon Web Services Resources | Global Resources. Aurora global
   * clusters are recorded in all enabled Regions The AWS::RDS::GlobalCluster resource type will be
   * recorded in all supported Config Region
   */
  includeGlobalResourceTypes?: boolean;
  /**
   * A comma-separated list that specifies which resource types Config records. For a list of valid
   * resourceTypes values, see the Resource Type Value column in Supported Amazon Web Services
   * resource Types in the Config developer guide. Required and optional fields Optionally, you can
   * set the useOnly field of RecordingStrategy to INCLUSION_BY_RESOURCE_TYPES. To record all
   * configuration changes, set the allSupported field of RecordingGroup to true, and either omit
   * this field or don't specify any resource types in this field. If you set the allSupported field
   * to false and specify values for resourceTy
   */
  resourceTypes?: ResourceTypeVariantRnfxzq[];
  exclusionByResourceTypes?: ExclusionByResourceTypes;
  recordingStrategy?: RecordingStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordingGroupSchema: Schema<RecordingGroup> = s.object<RecordingGroup>(
  {
    allSupported: s.optional(s.boolean()),
    includeGlobalResourceTypes: s.optional(s.boolean()),
    resourceTypes: s.optional(s.array(s.lazy(() => resourceTypeVariantRnfxzqSchema))),
    exclusionByResourceTypes: s.optional(s.lazy(() => exclusionByResourceTypesSchema)),
    recordingStrategy: s.optional(s.lazy(() => recordingStrategySchema)),
  },
  { additionalProperties: s.json() },
);
