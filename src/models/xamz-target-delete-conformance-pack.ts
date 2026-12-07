import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteConformancePack = {
  StarlingDoveServiceDeleteConformancePack: "StarlingDoveService.DeleteConformancePack",
} as const;
export type XAmzTargetDeleteConformancePack =
  | (typeof XAmzTargetDeleteConformancePack)[keyof typeof XAmzTargetDeleteConformancePack]
  | (string & {});

export const xAmzTargetDeleteConformancePackSchema: EnumSchema<XAmzTargetDeleteConformancePack> =
  s.enumOf<XAmzTargetDeleteConformancePack>(XAmzTargetDeleteConformancePack);
