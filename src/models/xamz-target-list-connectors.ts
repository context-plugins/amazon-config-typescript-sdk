import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListConnectors = {
  StarlingDoveServiceListConnectors: "StarlingDoveService.ListConnectors",
} as const;
export type XAmzTargetListConnectors =
  | (typeof XAmzTargetListConnectors)[keyof typeof XAmzTargetListConnectors]
  | (string & {});

export const xAmzTargetListConnectorsSchema: EnumSchema<XAmzTargetListConnectors> =
  s.enumOf<XAmzTargetListConnectors>(XAmzTargetListConnectors);
