import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetComplianceDetailsByResource = {
  StarlingDoveServiceGetComplianceDetailsByResource: "StarlingDoveService.GetComplianceDetailsByResource",
} as const;
export type XAmzTargetGetComplianceDetailsByResource =
  | (typeof XAmzTargetGetComplianceDetailsByResource)[keyof typeof XAmzTargetGetComplianceDetailsByResource]
  | (string & {});

export const xAmzTargetGetComplianceDetailsByResourceSchema: EnumSchema<XAmzTargetGetComplianceDetailsByResource> =
  s.enumOf<XAmzTargetGetComplianceDetailsByResource>(XAmzTargetGetComplianceDetailsByResource);
