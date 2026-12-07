import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutConnector = {
  StarlingDoveServicePutConnector: "StarlingDoveService.PutConnector",
} as const;
export type XAmzTargetPutConnector =
  | (typeof XAmzTargetPutConnector)[keyof typeof XAmzTargetPutConnector]
  | (string & {});

export const xAmzTargetPutConnectorSchema: EnumSchema<XAmzTargetPutConnector> =
  s.enumOf<XAmzTargetPutConnector>(XAmzTargetPutConnector);
