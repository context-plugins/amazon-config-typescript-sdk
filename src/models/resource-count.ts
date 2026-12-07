import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeResourceCountSchema,
  type ResourceTypeResourceCount,
} from "./resource-type-resource-count.js";

export type ResourceCount = {
  /** The resource type (for example, "AWS::EC2::Instance"). */
  resourceType?: ResourceTypeResourceCount;
  /** The number of resources. */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceCountSchema: Schema<ResourceCount> = s.object<ResourceCount>(
  {
    resourceType: s.optional(s.lazy(() => resourceTypeResourceCountSchema)),
    count: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
