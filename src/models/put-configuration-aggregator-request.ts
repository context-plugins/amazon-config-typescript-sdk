import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountAggregationSourceSchema,
  type AccountAggregationSource,
} from "./account-aggregation-source.js";
import { aggregatorFiltersSchema, type AggregatorFilters } from "./aggregator-filters.js";
import {
  organizationAggregationSourceSchema,
  type OrganizationAggregationSource,
} from "./organization-aggregation-source.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutConfigurationAggregatorRequest = {
  /** The name of the configuration aggregator. */
  configurationAggregatorName: string;
  /** A list of AccountAggregationSource object. */
  accountAggregationSources?: AccountAggregationSource[];
  organizationAggregationSource?: OrganizationAggregationSource;
  /** An array of tag object. */
  tags?: Tag[];
  aggregatorFilters?: AggregatorFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putConfigurationAggregatorRequestSchema: Schema<PutConfigurationAggregatorRequest> =
  s.object<PutConfigurationAggregatorRequest>(
    {
      configurationAggregatorName: s.string(),
      accountAggregationSources: s.optional(s.array(s.lazy(() => accountAggregationSourceSchema))),
      organizationAggregationSource: s.optional(s.lazy(() => organizationAggregationSourceSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      aggregatorFilters: s.optional(s.lazy(() => aggregatorFiltersSchema)),
      _keysMap: {
        configurationAggregatorName: "ConfigurationAggregatorName",
        accountAggregationSources: "AccountAggregationSources",
        organizationAggregationSource: "OrganizationAggregationSource",
        tags: "Tags",
        aggregatorFilters: "AggregatorFilters",
      },
    },
    { additionalProperties: s.json() },
  );
