import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of service principal filter to apply. INCLUDE specifies that the list of service
 * principals in the Value field will be aggregated and no other service principals will be
 * filtered.
 */
export const TypeAggregatorFilterServicePrincipal = {
  Include: "INCLUDE",
} as const;
export type TypeAggregatorFilterServicePrincipal =
  | (typeof TypeAggregatorFilterServicePrincipal)[keyof typeof TypeAggregatorFilterServicePrincipal]
  | (string & {});

export const typeAggregatorFilterServicePrincipalSchema: EnumSchema<TypeAggregatorFilterServicePrincipal> =
  s.enumOf<TypeAggregatorFilterServicePrincipal>(TypeAggregatorFilterServicePrincipal);
