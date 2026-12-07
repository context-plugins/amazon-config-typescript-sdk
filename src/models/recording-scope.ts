import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the ConfigurationItems in scope for the specified configuration recorder are
 * recorded for free (INTERNAL) or if it impacts the costs to your bill (PAID).
 */
export const RecordingScope = {
  Internal: "INTERNAL",
  Paid: "PAID",
} as const;
export type RecordingScope = (typeof RecordingScope)[keyof typeof RecordingScope] | (string & {});

export const recordingScopeSchema: EnumSchema<RecordingScope> = s.enumOf<RecordingScope>(RecordingScope);
