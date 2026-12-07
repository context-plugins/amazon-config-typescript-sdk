import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mode of an evaluation. The valid values are Detective or Proactive. */
export const Mode = {
  Detective: "DETECTIVE",
  Proactive: "PROACTIVE",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
