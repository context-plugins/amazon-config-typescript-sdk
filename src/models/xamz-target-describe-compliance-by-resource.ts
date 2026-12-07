import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeComplianceByResource = {
  StarlingDoveServiceDescribeComplianceByResource: "StarlingDoveService.DescribeComplianceByResource",
} as const;
export type XAmzTargetDescribeComplianceByResource =
  | (typeof XAmzTargetDescribeComplianceByResource)[keyof typeof XAmzTargetDescribeComplianceByResource]
  | (string & {});

export const xAmzTargetDescribeComplianceByResourceSchema: EnumSchema<XAmzTargetDescribeComplianceByResource> =
  s.enumOf<XAmzTargetDescribeComplianceByResource>(XAmzTargetDescribeComplianceByResource);
