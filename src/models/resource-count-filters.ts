import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type ResourceCountFilters = {
  /** The type of the Amazon Web Services resource. */
  resourceType?: ResourceType;
  /** The 12-digit ID of the account. */
  accountId?: string;
  /** The region where the account is located. */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceCountFiltersSchema: Schema<ResourceCountFilters> = s.object<ResourceCountFilters>(
  {
    resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
    accountId: s.optional(s.string()),
    region: s.optional(s.string()),
    _keysMap: {
      resourceType: "ResourceType",
      accountId: "AccountId",
      region: "Region",
    },
  },
  { additionalProperties: s.json() },
);
