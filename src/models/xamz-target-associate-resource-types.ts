import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociateResourceTypes = {
  StarlingDoveServiceAssociateResourceTypes: "StarlingDoveService.AssociateResourceTypes",
} as const;
export type XAmzTargetAssociateResourceTypes =
  | (typeof XAmzTargetAssociateResourceTypes)[keyof typeof XAmzTargetAssociateResourceTypes]
  | (string & {});

export const xAmzTargetAssociateResourceTypesSchema: EnumSchema<XAmzTargetAssociateResourceTypes> =
  s.enumOf<XAmzTargetAssociateResourceTypes>(XAmzTargetAssociateResourceTypes);
