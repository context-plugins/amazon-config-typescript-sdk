import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { useOnlySchema, type UseOnly } from "./use-only.js";

export type RecordingStrategy = {
  /**
   * The recording strategy for the configuration recorder. If you set this option to
   * ALL_SUPPORTED_RESOURCE_TYPES, Config records configuration changes for all supported resource
   * types, excluding the global IAM resource types. You also must set the allSupported field of
   * RecordingGroup to true. When Config adds support for a new resource type, Config automatically
   * starts recording resources of that type. For a list of supported resource types, see Supported
   * Resource Types in the Config developer guide. If you set this option to
   * INCLUSION_BY_RESOURCE_TYPES, Config records configuration changes for o
   */
  useOnly?: UseOnly;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordingStrategySchema: Schema<RecordingStrategy> = s.object<RecordingStrategy>(
  {
    useOnly: s.optional(s.lazy(() => useOnlySchema)),
  },
  { additionalProperties: s.json() },
);
