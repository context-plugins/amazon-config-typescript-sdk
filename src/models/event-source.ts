import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source of the event, such as an Amazon Web Services service, that triggers Config to evaluate
 * your Amazon Web Services resources.
 */
export const EventSource = {
  AwsConfig: "aws.config",
} as const;
export type EventSource = (typeof EventSource)[keyof typeof EventSource] | (string & {});

export const eventSourceSchema: EnumSchema<EventSource> = s.enumOf<EventSource>(EventSource);
