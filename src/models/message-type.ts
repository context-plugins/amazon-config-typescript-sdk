import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of notification that triggers Config to run an evaluation for a rule. You can specify
 * the following notification types: ConfigurationItemChangeNotification - Triggers an evaluation
 * when Config delivers a configuration item as a result of a resource change.
 * OversizedConfigurationItemChangeNotification - Triggers an evaluation when Config delivers an
 * oversized configuration item. Config may generate this notification type when a resource changes
 * and the notification exceeds the maximum size allowed by Amazon SNS. ScheduledNotification -
 * Triggers a periodic evaluation at the frequency sp
 */
export const MessageType = {
  ConfigurationItemChangeNotification: "ConfigurationItemChangeNotification",
  ConfigurationSnapshotDeliveryCompleted: "ConfigurationSnapshotDeliveryCompleted",
  ScheduledNotification: "ScheduledNotification",
  OversizedConfigurationItemChangeNotification: "OversizedConfigurationItemChangeNotification",
} as const;
export type MessageType = (typeof MessageType)[keyof typeof MessageType] | (string & {});

export const messageTypeSchema: EnumSchema<MessageType> = s.enumOf<MessageType>(MessageType);
