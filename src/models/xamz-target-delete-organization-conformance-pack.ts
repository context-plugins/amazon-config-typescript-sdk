import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteOrganizationConformancePack = {
  StarlingDoveServiceDeleteOrganizationConformancePack:
    "StarlingDoveService.DeleteOrganizationConformancePack",
} as const;
export type XAmzTargetDeleteOrganizationConformancePack =
  | (typeof XAmzTargetDeleteOrganizationConformancePack)[keyof typeof XAmzTargetDeleteOrganizationConformancePack]
  | (string & {});

export const xAmzTargetDeleteOrganizationConformancePackSchema: EnumSchema<XAmzTargetDeleteOrganizationConformancePack> =
  s.enumOf<XAmzTargetDeleteOrganizationConformancePack>(XAmzTargetDeleteOrganizationConformancePack);
