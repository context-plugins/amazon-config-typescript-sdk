import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRemediationExceptions = {
  StarlingDoveServiceDescribeRemediationExceptions: "StarlingDoveService.DescribeRemediationExceptions",
} as const;
export type XAmzTargetDescribeRemediationExceptions =
  | (typeof XAmzTargetDescribeRemediationExceptions)[keyof typeof XAmzTargetDescribeRemediationExceptions]
  | (string & {});

export const xAmzTargetDescribeRemediationExceptionsSchema: EnumSchema<XAmzTargetDescribeRemediationExceptions> =
  s.enumOf<XAmzTargetDescribeRemediationExceptions>(XAmzTargetDescribeRemediationExceptions);
