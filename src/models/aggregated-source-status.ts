import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastUpdateStatusSchema, type LastUpdateStatus } from "./last-update-status.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";

export type AggregatedSourceStatus = {
  /** The source account ID or an organization. */
  sourceId?: string;
  /** The source account or an organization. */
  sourceType?: SourceType;
  /** The region authorized to collect aggregated data. */
  awsRegion?: string;
  /**
   * Filters the last updated status type. Valid value FAILED indicates errors while moving data.
   * Valid value SUCCEEDED indicates the data was successfully moved. Valid value OUTDATED indicates
   * the data is not the most recent.
   */
  lastUpdateStatus?: LastUpdateStatus;
  /** The time of the last update. */
  lastUpdateTime?: Date;
  /** The error code that Config returned when the source account aggregation last failed. */
  lastErrorCode?: string;
  /** The message indicating that the source account aggregation failed due to an error. */
  lastErrorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregatedSourceStatusSchema: Schema<AggregatedSourceStatus> = s.object<AggregatedSourceStatus>(
  {
    sourceId: s.optional(s.string()),
    sourceType: s.optional(s.lazy(() => sourceTypeSchema)),
    awsRegion: s.optional(s.string()),
    lastUpdateStatus: s.optional(s.lazy(() => lastUpdateStatusSchema)),
    lastUpdateTime: s.optional(s.dateTime()),
    lastErrorCode: s.optional(s.string()),
    lastErrorMessage: s.optional(s.string()),
    _keysMap: {
      sourceId: "SourceId",
      sourceType: "SourceType",
      awsRegion: "AwsRegion",
      lastUpdateStatus: "LastUpdateStatus",
      lastUpdateTime: "LastUpdateTime",
      lastErrorCode: "LastErrorCode",
      lastErrorMessage: "LastErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
