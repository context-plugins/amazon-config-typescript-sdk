import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of resource type filter to apply. INCLUDE specifies that the list of resource types in
 * the Value field will be aggregated and no other resource types will be filtered.
 */
export const Type = {
  Include: "INCLUDE",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
