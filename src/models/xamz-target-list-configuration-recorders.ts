import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListConfigurationRecorders = {
  StarlingDoveServiceListConfigurationRecorders: "StarlingDoveService.ListConfigurationRecorders",
} as const;
export type XAmzTargetListConfigurationRecorders =
  | (typeof XAmzTargetListConfigurationRecorders)[keyof typeof XAmzTargetListConfigurationRecorders]
  | (string & {});

export const xAmzTargetListConfigurationRecordersSchema: EnumSchema<XAmzTargetListConfigurationRecorders> =
  s.enumOf<XAmzTargetListConfigurationRecorders>(XAmzTargetListConfigurationRecorders);
