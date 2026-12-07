import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterNameSchema, type FilterName } from "./filter-name.js";

export type ConnectorFilter = {
  /** The name of the filter. Currently, only provider is supported. */
  filterName?: FilterName;
  /**
   * The value of the filter. For provider, valid values include: AZURE – The connector is for
   * Microsoft Azure GCP – The connector is for Google Cloud
   */
  filterValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorFilterSchema: Schema<ConnectorFilter> = s.object<ConnectorFilter>(
  {
    filterName: s.optional(s.lazy(() => filterNameSchema)),
    filterValues: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
