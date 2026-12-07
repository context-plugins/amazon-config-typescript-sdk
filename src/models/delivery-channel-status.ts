import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configExportDeliveryInfoSchema,
  type ConfigExportDeliveryInfo,
} from "./config-export-delivery-info.js";
import {
  configStreamDeliveryInfoSchema,
  type ConfigStreamDeliveryInfo,
} from "./config-stream-delivery-info.js";

export type DeliveryChannelStatus = {
  /** The name of the delivery channel. */
  name?: string;
  configSnapshotDeliveryInfo?: ConfigExportDeliveryInfo;
  configHistoryDeliveryInfo?: ConfigExportDeliveryInfo;
  configStreamDeliveryInfo?: ConfigStreamDeliveryInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryChannelStatusSchema: Schema<DeliveryChannelStatus> = s.object<DeliveryChannelStatus>(
  {
    name: s.optional(s.string()),
    configSnapshotDeliveryInfo: s.optional(s.lazy(() => configExportDeliveryInfoSchema)),
    configHistoryDeliveryInfo: s.optional(s.lazy(() => configExportDeliveryInfoSchema)),
    configStreamDeliveryInfo: s.optional(s.lazy(() => configStreamDeliveryInfoSchema)),
  },
  { additionalProperties: s.json() },
);
