import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conformancePackStateSchema, type ConformancePackState } from "./conformance-pack-state.js";

export type ConformancePackStatusDetail = {
  /** Name of the conformance pack. */
  conformancePackName: string;
  /** ID of the conformance pack. */
  conformancePackId: string;
  /** Amazon Resource Name (ARN) of comformance pack. */
  conformancePackArn: string;
  /**
   * Indicates deployment status of conformance pack. Config sets the state of the conformance pack
   * to: CREATE_IN_PROGRESS when a conformance pack creation is in progress for an account.
   * CREATE_COMPLETE when a conformance pack has been successfully created in your account.
   * CREATE_FAILED when a conformance pack creation failed in your account. DELETE_IN_PROGRESS when
   * a conformance pack deletion is in progress. DELETE_FAILED when a conformance pack deletion
   * failed in your account.
   */
  conformancePackState: ConformancePackState;
  /** Amazon Resource Name (ARN) of CloudFormation stack. */
  stackArn: string;
  /** The reason of conformance pack creation failure. */
  conformancePackStatusReason?: string;
  /** Last time when conformation pack creation and update was requested. */
  lastUpdateRequestedTime: Date;
  /** Last time when conformation pack creation and update was successful. */
  lastUpdateCompletedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conformancePackStatusDetailSchema: Schema<ConformancePackStatusDetail> =
  s.object<ConformancePackStatusDetail>(
    {
      conformancePackName: s.string(),
      conformancePackId: s.string(),
      conformancePackArn: s.string(),
      conformancePackState: conformancePackStateSchema,
      stackArn: s.string(),
      conformancePackStatusReason: s.optional(s.string()),
      lastUpdateRequestedTime: s.dateTime(),
      lastUpdateCompletedTime: s.optional(s.dateTime()),
      _keysMap: {
        conformancePackName: "ConformancePackName",
        conformancePackId: "ConformancePackId",
        conformancePackArn: "ConformancePackArn",
        conformancePackState: "ConformancePackState",
        stackArn: "StackArn",
        conformancePackStatusReason: "ConformancePackStatusReason",
        lastUpdateRequestedTime: "LastUpdateRequestedTime",
        lastUpdateCompletedTime: "LastUpdateCompletedTime",
      },
    },
    { additionalProperties: s.json() },
  );
