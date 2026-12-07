import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregatorFilterResourceTypeSchema,
  type AggregatorFilterResourceType,
} from "./aggregator-filter-resource-type.js";
import {
  aggregatorFilterServicePrincipalSchema,
  type AggregatorFilterServicePrincipal,
} from "./aggregator-filter-service-principal.js";

export type AggregatorFilters = {
  resourceType?: AggregatorFilterResourceType;
  servicePrincipal?: AggregatorFilterServicePrincipal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregatorFiltersSchema: Schema<AggregatorFilters> = s.object<AggregatorFilters>(
  {
    resourceType: s.optional(s.lazy(() => aggregatorFilterResourceTypeSchema)),
    servicePrincipal: s.optional(s.lazy(() => aggregatorFilterServicePrincipalSchema)),
    _keysMap: {
      resourceType: "ResourceType",
      servicePrincipal: "ServicePrincipal",
    },
  },
  { additionalProperties: s.json() },
);
