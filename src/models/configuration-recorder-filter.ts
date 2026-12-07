import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  filterNameAwsConfigOperationsApiSchema,
  type FilterNameAwsConfigOperationsApi,
} from "./filter-name-aws-config-operations-api.js";

export type ConfigurationRecorderFilter = {
  /** The name of the type of filter. Currently, only recordingScope is supported. */
  filterName?: FilterNameAwsConfigOperationsApi;
  /**
   * The value of the filter. For recordingScope, valid values include: INTERNAL and PAID. INTERNAL
   * indicates that the ConfigurationItems in scope for the configuration recorder are recorded for
   * free. PAID indicates that the ConfigurationItems in scope for the configuration recorder impact
   * the costs to your bill.
   */
  filterValue?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationRecorderFilterSchema: Schema<ConfigurationRecorderFilter> =
  s.object<ConfigurationRecorderFilter>(
    {
      filterName: s.optional(s.lazy(() => filterNameAwsConfigOperationsApiSchema)),
      filterValue: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
