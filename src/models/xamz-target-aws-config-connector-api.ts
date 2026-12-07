import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsConfigConnectorApi = {
  StarlingDoveServiceDeleteConnector: "StarlingDoveService.DeleteConnector",
} as const;
export type XAmzTargetAwsConfigConnectorApi =
  | (typeof XAmzTargetAwsConfigConnectorApi)[keyof typeof XAmzTargetAwsConfigConnectorApi]
  | (string & {});

export const xAmzTargetAwsConfigConnectorApiSchema: EnumSchema<XAmzTargetAwsConfigConnectorApi> =
  s.enumOf<XAmzTargetAwsConfigConnectorApi>(XAmzTargetAwsConfigConnectorApi);
