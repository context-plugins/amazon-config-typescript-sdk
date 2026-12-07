import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSourceSchema, type EventSource } from "./event-source.js";
import {
  maximumExecutionFrequencySchema,
  type MaximumExecutionFrequency,
} from "./maximum-execution-frequency.js";
import { messageTypeSchema, type MessageType } from "./message-type.js";

export type SourceDetail = {
  /**
   * The source of the event, such as an Amazon Web Services service, that triggers Config to
   * evaluate your Amazon Web Services resources.
   */
  eventSource?: EventSource;
  /**
   * The type of notification that triggers Config to run an evaluation for a rule. You can specify
   * the following notification types: ConfigurationItemChangeNotification - Triggers an evaluation
   * when Config delivers a configuration item as a result of a resource change.
   * OversizedConfigurationItemChangeNotification - Triggers an evaluation when Config delivers an
   * oversized configuration item. Config may generate this notification type when a resource
   * changes and the notification exceeds the maximum size allowed by Amazon SNS.
   * ScheduledNotification - Triggers a periodic evaluation at the frequency sp
   */
  messageType?: MessageType;
  /**
   * The frequency at which you want Config to run evaluations for a custom rule with a periodic
   * trigger. If you specify a value for MaximumExecutionFrequency, then MessageType must use the
   * ScheduledNotification value. By default, rules with a periodic trigger are evaluated every 24
   * hours. To change the frequency, specify a valid value for the MaximumExecutionFrequency
   * parameter. Based on the valid value you choose, Config runs evaluations once for each valid
   * value. For example, if you choose Three_Hours, Config runs evaluations once every three hours.
   * In this case, Three_Hours is the frequency of
   */
  maximumExecutionFrequency?: MaximumExecutionFrequency;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceDetailSchema: Schema<SourceDetail> = s.object<SourceDetail>(
  {
    eventSource: s.optional(s.lazy(() => eventSourceSchema)),
    messageType: s.optional(s.lazy(() => messageTypeSchema)),
    maximumExecutionFrequency: s.optional(s.lazy(() => maximumExecutionFrequencySchema)),
    _keysMap: {
      eventSource: "EventSource",
      messageType: "MessageType",
      maximumExecutionFrequency: "MaximumExecutionFrequency",
    },
  },
  { additionalProperties: s.json() },
);
