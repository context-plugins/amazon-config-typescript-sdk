import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAggregatorFilterServicePrincipalSchema,
  type TypeAggregatorFilterServicePrincipal,
} from "./type-aggregator-filter-service-principal.js";

export type AggregatorFilterServicePrincipal = {
  /**
   * The type of service principal filter to apply. INCLUDE specifies that the list of service
   * principals in the Value field will be aggregated and no other service principals will be
   * filtered.
   */
  type?: TypeAggregatorFilterServicePrincipal;
  /**
   * Comma-separated list of service principals for the linked Amazon Web Services services to
   * filter your aggregated service-linked configuration recorders.
   */
  value?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregatorFilterServicePrincipalSchema: Schema<AggregatorFilterServicePrincipal> =
  s.object<AggregatorFilterServicePrincipal>(
    {
      type: s.optional(s.lazy(() => typeAggregatorFilterServicePrincipalSchema)),
      value: s.optional(s.array(s.string())),
      _keysMap: {
        type: "Type",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
