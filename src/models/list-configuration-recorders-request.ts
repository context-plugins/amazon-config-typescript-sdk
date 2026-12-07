import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationRecorderFilterSchema,
  type ConfigurationRecorderFilter,
} from "./configuration-recorder-filter.js";

export type ListConfigurationRecordersRequest = {
  /**
   * Filters the results based on a list of ConfigurationRecorderFilter objects that you specify.
   */
  filters?: ConfigurationRecorderFilter[];
  /** The maximum number of results to include in the response. */
  maxResults?: number;
  /**
   * The NextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConfigurationRecordersRequestSchema: Schema<ListConfigurationRecordersRequest> =
  s.object<ListConfigurationRecordersRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => configurationRecorderFilterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
