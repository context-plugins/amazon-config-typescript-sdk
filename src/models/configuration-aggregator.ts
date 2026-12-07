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

export type ConfigurationAggregator = {
  /** The name of the aggregator. */
  configurationAggregatorName?: string;
  /** The Amazon Resource Name (ARN) of the aggregator. */
  configurationAggregatorArn?: string;
  /** Provides a list of source accounts and regions to be aggregated. */
  accountAggregationSources?: AccountAggregationSource[];
  organizationAggregationSource?: OrganizationAggregationSource;
  /** The time stamp when the configuration aggregator was created. */
  creationTime?: Date;
  /** The time of the last update. */
  lastUpdatedTime?: Date;
  /** Amazon Web Services service that created the configuration aggregator. */
  createdBy?: string;
  aggregatorFilters?: AggregatorFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationAggregatorSchema: Schema<ConfigurationAggregator> =
  s.object<ConfigurationAggregator>(
    {
      configurationAggregatorName: s.optional(s.string()),
      configurationAggregatorArn: s.optional(s.string()),
      accountAggregationSources: s.optional(s.array(s.lazy(() => accountAggregationSourceSchema))),
      organizationAggregationSource: s.optional(s.lazy(() => organizationAggregationSourceSchema)),
      creationTime: s.optional(s.dateTime()),
      lastUpdatedTime: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      aggregatorFilters: s.optional(s.lazy(() => aggregatorFiltersSchema)),
      _keysMap: {
        configurationAggregatorName: "ConfigurationAggregatorName",
        configurationAggregatorArn: "ConfigurationAggregatorArn",
        accountAggregationSources: "AccountAggregationSources",
        organizationAggregationSource: "OrganizationAggregationSource",
        creationTime: "CreationTime",
        lastUpdatedTime: "LastUpdatedTime",
        createdBy: "CreatedBy",
        aggregatorFilters: "AggregatorFilters",
      },
    },
    { additionalProperties: s.json() },
  );
