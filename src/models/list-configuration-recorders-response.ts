import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationRecorderSummarySchema,
  type ConfigurationRecorderSummary,
} from "./configuration-recorder-summary.js";

export type ListConfigurationRecordersResponse = {
  /** A list of ConfigurationRecorderSummary objects that includes. */
  configurationRecorderSummaries: ConfigurationRecorderSummary[];
  /**
   * The NextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConfigurationRecordersResponseSchema: Schema<ListConfigurationRecordersResponse> =
  s.object<ListConfigurationRecordersResponse>(
    {
      configurationRecorderSummaries: s.array(s.lazy(() => configurationRecorderSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configurationRecorderSummaries: "ConfigurationRecorderSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
