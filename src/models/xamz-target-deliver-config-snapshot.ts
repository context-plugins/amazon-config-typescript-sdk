import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeliverConfigSnapshot = {
  StarlingDoveServiceDeliverConfigSnapshot: "StarlingDoveService.DeliverConfigSnapshot",
} as const;
export type XAmzTargetDeliverConfigSnapshot =
  | (typeof XAmzTargetDeliverConfigSnapshot)[keyof typeof XAmzTargetDeliverConfigSnapshot]
  | (string & {});

export const xAmzTargetDeliverConfigSnapshotSchema: EnumSchema<XAmzTargetDeliverConfigSnapshot> =
  s.enumOf<XAmzTargetDeliverConfigSnapshot>(XAmzTargetDeliverConfigSnapshot);
