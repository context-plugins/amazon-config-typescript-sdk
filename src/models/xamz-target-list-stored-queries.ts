import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListStoredQueries = {
  StarlingDoveServiceListStoredQueries: "StarlingDoveService.ListStoredQueries",
} as const;
export type XAmzTargetListStoredQueries =
  | (typeof XAmzTargetListStoredQueries)[keyof typeof XAmzTargetListStoredQueries]
  | (string & {});

export const xAmzTargetListStoredQueriesSchema: EnumSchema<XAmzTargetListStoredQueries> =
  s.enumOf<XAmzTargetListStoredQueries>(XAmzTargetListStoredQueries);
