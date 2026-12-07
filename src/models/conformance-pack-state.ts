import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates deployment status of conformance pack. Config sets the state of the conformance pack
 * to: CREATE_IN_PROGRESS when a conformance pack creation is in progress for an account.
 * CREATE_COMPLETE when a conformance pack has been successfully created in your account.
 * CREATE_FAILED when a conformance pack creation failed in your account. DELETE_IN_PROGRESS when a
 * conformance pack deletion is in progress. DELETE_FAILED when a conformance pack deletion failed
 * in your account.
 */
export const ConformancePackState = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateComplete: "CREATE_COMPLETE",
  CreateFailed: "CREATE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type ConformancePackState =
  | (typeof ConformancePackState)[keyof typeof ConformancePackState]
  | (string & {});

export const conformancePackStateSchema: EnumSchema<ConformancePackState> =
  s.enumOf<ConformancePackState>(ConformancePackState);
