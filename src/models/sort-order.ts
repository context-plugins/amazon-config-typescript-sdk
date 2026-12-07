import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines the order in which conformance pack compliance scores are sorted. Either in ascending
 * or descending order. By default, conformance pack compliance scores are sorted in alphabetical
 * order by name of the conformance pack. Conformance pack compliance scores are sorted in reverse
 * alphabetical order if you enter DESCENDING. You can sort conformance pack compliance scores by
 * the numerical value of the compliance score by entering SCORE in the SortBy action. When
 * compliance scores are sorted by SCORE, conformance packs with a compliance score of
 * INSUFFICIENT_DATA will be last when sorting
 */
export const SortOrder = {
  Ascending: "ASCENDING",
  Descending: "DESCENDING",
} as const;
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder] | (string & {});

export const sortOrderSchema: EnumSchema<SortOrder> = s.enumOf<SortOrder>(SortOrder);
