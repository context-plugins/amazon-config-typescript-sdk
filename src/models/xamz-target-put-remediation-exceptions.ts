import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRemediationExceptions = {
  StarlingDoveServicePutRemediationExceptions: "StarlingDoveService.PutRemediationExceptions",
} as const;
export type XAmzTargetPutRemediationExceptions =
  | (typeof XAmzTargetPutRemediationExceptions)[keyof typeof XAmzTargetPutRemediationExceptions]
  | (string & {});

export const xAmzTargetPutRemediationExceptionsSchema: EnumSchema<XAmzTargetPutRemediationExceptions> =
  s.enumOf<XAmzTargetPutRemediationExceptions>(XAmzTargetPutRemediationExceptions);
