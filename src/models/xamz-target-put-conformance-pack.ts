import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutConformancePack = {
  StarlingDoveServicePutConformancePack: "StarlingDoveService.PutConformancePack",
} as const;
export type XAmzTargetPutConformancePack =
  | (typeof XAmzTargetPutConformancePack)[keyof typeof XAmzTargetPutConformancePack]
  | (string & {});

export const xAmzTargetPutConformancePackSchema: EnumSchema<XAmzTargetPutConformancePack> =
  s.enumOf<XAmzTargetPutConformancePack>(XAmzTargetPutConformancePack);
