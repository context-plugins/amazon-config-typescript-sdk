import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateResourceTypes = {
  StarlingDoveServiceDisassociateResourceTypes: "StarlingDoveService.DisassociateResourceTypes",
} as const;
export type XAmzTargetDisassociateResourceTypes =
  | (typeof XAmzTargetDisassociateResourceTypes)[keyof typeof XAmzTargetDisassociateResourceTypes]
  | (string & {});

export const xAmzTargetDisassociateResourceTypesSchema: EnumSchema<XAmzTargetDisassociateResourceTypes> =
  s.enumOf<XAmzTargetDisassociateResourceTypes>(XAmzTargetDisassociateResourceTypes);
