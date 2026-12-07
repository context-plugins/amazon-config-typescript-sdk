import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastStatusSchema, type LastStatus } from "./last-status.js";

export type ConfigExportDeliveryInfo = {
  /** Status of the last attempted delivery. */
  lastStatus?: LastStatus;
  /** The error code from the last attempted delivery. */
  lastErrorCode?: string;
  /** The error message from the last attempted delivery. */
  lastErrorMessage?: string;
  /** The time of the last attempted delivery. */
  lastAttemptTime?: Date;
  /** The time of the last successful delivery. */
  lastSuccessfulTime?: Date;
  /** The time that the next delivery occurs. */
  nextDeliveryTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configExportDeliveryInfoSchema: Schema<ConfigExportDeliveryInfo> =
  s.object<ConfigExportDeliveryInfo>(
    {
      lastStatus: s.optional(s.lazy(() => lastStatusSchema)),
      lastErrorCode: s.optional(s.string()),
      lastErrorMessage: s.optional(s.string()),
      lastAttemptTime: s.optional(s.dateTime()),
      lastSuccessfulTime: s.optional(s.dateTime()),
      nextDeliveryTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
