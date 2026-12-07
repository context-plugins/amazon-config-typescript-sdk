import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetConnector = {
  StarlingDoveServiceGetConnector: "StarlingDoveService.GetConnector",
} as const;
export type XAmzTargetGetConnector =
  | (typeof XAmzTargetGetConnector)[keyof typeof XAmzTargetGetConnector]
  | (string & {});

export const xAmzTargetGetConnectorSchema: EnumSchema<XAmzTargetGetConnector> =
  s.enumOf<XAmzTargetGetConnector>(XAmzTargetGetConnector);
