import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRemediationExceptions = {
  StarlingDoveServiceDeleteRemediationExceptions: "StarlingDoveService.DeleteRemediationExceptions",
} as const;
export type XAmzTargetDeleteRemediationExceptions =
  | (typeof XAmzTargetDeleteRemediationExceptions)[keyof typeof XAmzTargetDeleteRemediationExceptions]
  | (string & {});

export const xAmzTargetDeleteRemediationExceptionsSchema: EnumSchema<XAmzTargetDeleteRemediationExceptions> =
  s.enumOf<XAmzTargetDeleteRemediationExceptions>(XAmzTargetDeleteRemediationExceptions);
