import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The chronological order for configuration items listed. By default, the results are listed in
 * reverse chronological order.
 */
export const ChronologicalOrder = {
  Reverse: "Reverse",
  Forward: "Forward",
} as const;
export type ChronologicalOrder = (typeof ChronologicalOrder)[keyof typeof ChronologicalOrder] | (string & {});

export const chronologicalOrderSchema: EnumSchema<ChronologicalOrder> =
  s.enumOf<ChronologicalOrder>(ChronologicalOrder);
