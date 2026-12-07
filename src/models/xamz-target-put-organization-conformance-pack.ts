import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutOrganizationConformancePack = {
  StarlingDoveServicePutOrganizationConformancePack: "StarlingDoveService.PutOrganizationConformancePack",
} as const;
export type XAmzTargetPutOrganizationConformancePack =
  | (typeof XAmzTargetPutOrganizationConformancePack)[keyof typeof XAmzTargetPutOrganizationConformancePack]
  | (string & {});

export const xAmzTargetPutOrganizationConformancePackSchema: EnumSchema<XAmzTargetPutOrganizationConformancePack> =
  s.enumOf<XAmzTargetPutOrganizationConformancePack>(XAmzTargetPutOrganizationConformancePack);
