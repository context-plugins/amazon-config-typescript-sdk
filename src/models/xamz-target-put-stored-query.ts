import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutStoredQuery = {
  StarlingDoveServicePutStoredQuery: "StarlingDoveService.PutStoredQuery",
} as const;
export type XAmzTargetPutStoredQuery =
  | (typeof XAmzTargetPutStoredQuery)[keyof typeof XAmzTargetPutStoredQuery]
  | (string & {});

export const xAmzTargetPutStoredQuerySchema: EnumSchema<XAmzTargetPutStoredQuery> =
  s.enumOf<XAmzTargetPutStoredQuery>(XAmzTargetPutStoredQuery);
