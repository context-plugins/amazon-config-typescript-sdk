import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the filter. Currently, only provider is supported. */
export const FilterName = {
  Provider: "provider",
} as const;
export type FilterName = (typeof FilterName)[keyof typeof FilterName] | (string & {});

export const filterNameSchema: EnumSchema<FilterName> = s.enumOf<FilterName>(FilterName);
