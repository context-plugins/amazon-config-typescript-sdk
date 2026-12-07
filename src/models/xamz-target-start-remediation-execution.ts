import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartRemediationExecution = {
  StarlingDoveServiceStartRemediationExecution: "StarlingDoveService.StartRemediationExecution",
} as const;
export type XAmzTargetStartRemediationExecution =
  | (typeof XAmzTargetStartRemediationExecution)[keyof typeof XAmzTargetStartRemediationExecution]
  | (string & {});

export const xAmzTargetStartRemediationExecutionSchema: EnumSchema<XAmzTargetStartRemediationExecution> =
  s.enumOf<XAmzTargetStartRemediationExecution>(XAmzTargetStartRemediationExecution);
