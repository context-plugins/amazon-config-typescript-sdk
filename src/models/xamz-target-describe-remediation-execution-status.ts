import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRemediationExecutionStatus = {
  StarlingDoveServiceDescribeRemediationExecutionStatus:
    "StarlingDoveService.DescribeRemediationExecutionStatus",
} as const;
export type XAmzTargetDescribeRemediationExecutionStatus =
  | (typeof XAmzTargetDescribeRemediationExecutionStatus)[keyof typeof XAmzTargetDescribeRemediationExecutionStatus]
  | (string & {});

export const xAmzTargetDescribeRemediationExecutionStatusSchema: EnumSchema<XAmzTargetDescribeRemediationExecutionStatus> =
  s.enumOf<XAmzTargetDescribeRemediationExecutionStatus>(XAmzTargetDescribeRemediationExecutionStatus);
