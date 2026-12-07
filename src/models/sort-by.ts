import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sorts your conformance pack compliance scores in either ascending or descending order, depending
 * on SortOrder. By default, conformance pack compliance scores are sorted in alphabetical order by
 * name of the conformance pack. Enter SCORE, to sort conformance pack compliance scores by the
 * numerical value of the compliance score.
 */
export const SortBy = {
  Score: "SCORE",
} as const;
export type SortBy = (typeof SortBy)[keyof typeof SortBy] | (string & {});

export const sortBySchema: EnumSchema<SortBy> = s.enumOf<SortBy>(SortBy);
