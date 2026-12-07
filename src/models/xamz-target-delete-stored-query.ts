import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteStoredQuery = {
  StarlingDoveServiceDeleteStoredQuery: "StarlingDoveService.DeleteStoredQuery",
} as const;
export type XAmzTargetDeleteStoredQuery =
  | (typeof XAmzTargetDeleteStoredQuery)[keyof typeof XAmzTargetDeleteStoredQuery]
  | (string & {});

export const xAmzTargetDeleteStoredQuerySchema: EnumSchema<XAmzTargetDeleteStoredQuery> =
  s.enumOf<XAmzTargetDeleteStoredQuery>(XAmzTargetDeleteStoredQuery);
