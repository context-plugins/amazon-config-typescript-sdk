import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lastStatusConfigStreamDeliveryInfoSchema,
  type LastStatusConfigStreamDeliveryInfo,
} from "./last-status-config-stream-delivery-info.js";

export type ConfigStreamDeliveryInfo = {
  /**
   * Status of the last attempted delivery. Note Providing an SNS topic on a DeliveryChannel for
   * Config is optional. If the SNS delivery is turned off, the last status will be Not_Applicable.
   */
  lastStatus?: LastStatusConfigStreamDeliveryInfo;
  /** The error code from the last attempted delivery. */
  lastErrorCode?: string;
  /** The error message from the last attempted delivery. */
  lastErrorMessage?: string;
  /** The time from the last status change. */
  lastStatusChangeTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configStreamDeliveryInfoSchema: Schema<ConfigStreamDeliveryInfo> =
  s.object<ConfigStreamDeliveryInfo>(
    {
      lastStatus: s.optional(s.lazy(() => lastStatusConfigStreamDeliveryInfoSchema)),
      lastErrorCode: s.optional(s.string()),
      lastErrorMessage: s.optional(s.string()),
      lastStatusChangeTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
