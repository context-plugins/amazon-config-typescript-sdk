import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetStoredQuery = {
  StarlingDoveServiceGetStoredQuery: "StarlingDoveService.GetStoredQuery",
} as const;
export type XAmzTargetGetStoredQuery =
  | (typeof XAmzTargetGetStoredQuery)[keyof typeof XAmzTargetGetStoredQuery]
  | (string & {});

export const xAmzTargetGetStoredQuerySchema: EnumSchema<XAmzTargetGetStoredQuery> =
  s.enumOf<XAmzTargetGetStoredQuery>(XAmzTargetGetStoredQuery);
