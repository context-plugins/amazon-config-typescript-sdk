import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceFilters = {
  /** The 12-digit source account ID. */
  accountId?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The name of the resource. */
  resourceName?: string;
  /** The source region. */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceFiltersSchema: Schema<ResourceFilters> = s.object<ResourceFilters>(
  {
    accountId: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    resourceName: s.optional(s.string()),
    region: s.optional(s.string()),
    _keysMap: {
      accountId: "AccountId",
      resourceId: "ResourceId",
      resourceName: "ResourceName",
      region: "Region",
    },
  },
  { additionalProperties: s.json() },
);
