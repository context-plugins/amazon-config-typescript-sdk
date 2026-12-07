import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfigRuleEvaluationStatus = {
  /** The name of the Config rule. */
  configRuleName?: string;
  /** The Amazon Resource Name (ARN) of the Config rule. */
  configRuleArn?: string;
  /** The ID of the Config rule. */
  configRuleId?: string;
  /**
   * The time that Config last successfully invoked the Config rule to evaluate your Amazon Web
   * Services resources.
   */
  lastSuccessfulInvocationTime?: Date;
  /**
   * The time that Config last failed to invoke the Config rule to evaluate your Amazon Web Services
   * resources.
   */
  lastFailedInvocationTime?: Date;
  /**
   * The time that Config last successfully evaluated your Amazon Web Services resources against the
   * rule.
   */
  lastSuccessfulEvaluationTime?: Date;
  /**
   * The time that Config last failed to evaluate your Amazon Web Services resources against the
   * rule.
   */
  lastFailedEvaluationTime?: Date;
  /** The time that you first activated the Config rule. */
  firstActivatedTime?: Date;
  /** The time that you last turned off the Config rule. */
  lastDeactivatedTime?: Date;
  /** The error code that Config returned when the rule last failed. */
  lastErrorCode?: string;
  /** The error message that Config returned when the rule last failed. */
  lastErrorMessage?: string;
  /**
   * Indicates whether Config has evaluated your resources against the rule at least once. true -
   * Config has evaluated your Amazon Web Services resources against the rule at least once. false -
   * Config has not finished evaluating your Amazon Web Services resources against the rule at least
   * once.
   */
  firstEvaluationStarted?: boolean;
  /**
   * The status of the last attempted delivery of a debug log for your Config Custom Policy rules.
   * Either Successful or Failed.
   */
  lastDebugLogDeliveryStatus?: string;
  /**
   * The reason Config was not able to deliver a debug log. This is for the last failed attempt to
   * retrieve a debug log for your Config Custom Policy rules.
   */
  lastDebugLogDeliveryStatusReason?: string;
  /** The time Config last attempted to deliver a debug log for your Config Custom Policy rules. */
  lastDebugLogDeliveryTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configRuleEvaluationStatusSchema: Schema<ConfigRuleEvaluationStatus> =
  s.object<ConfigRuleEvaluationStatus>(
    {
      configRuleName: s.optional(s.string()),
      configRuleArn: s.optional(s.string()),
      configRuleId: s.optional(s.string()),
      lastSuccessfulInvocationTime: s.optional(s.dateTime()),
      lastFailedInvocationTime: s.optional(s.dateTime()),
      lastSuccessfulEvaluationTime: s.optional(s.dateTime()),
      lastFailedEvaluationTime: s.optional(s.dateTime()),
      firstActivatedTime: s.optional(s.dateTime()),
      lastDeactivatedTime: s.optional(s.dateTime()),
      lastErrorCode: s.optional(s.string()),
      lastErrorMessage: s.optional(s.string()),
      firstEvaluationStarted: s.optional(s.boolean()),
      lastDebugLogDeliveryStatus: s.optional(s.string()),
      lastDebugLogDeliveryStatusReason: s.optional(s.string()),
      lastDebugLogDeliveryTime: s.optional(s.dateTime()),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        configRuleArn: "ConfigRuleArn",
        configRuleId: "ConfigRuleId",
        lastSuccessfulInvocationTime: "LastSuccessfulInvocationTime",
        lastFailedInvocationTime: "LastFailedInvocationTime",
        lastSuccessfulEvaluationTime: "LastSuccessfulEvaluationTime",
        lastFailedEvaluationTime: "LastFailedEvaluationTime",
        firstActivatedTime: "FirstActivatedTime",
        lastDeactivatedTime: "LastDeactivatedTime",
        lastErrorCode: "LastErrorCode",
        lastErrorMessage: "LastErrorMessage",
        firstEvaluationStarted: "FirstEvaluationStarted",
        lastDebugLogDeliveryStatus: "LastDebugLogDeliveryStatus",
        lastDebugLogDeliveryStatusReason: "LastDebugLogDeliveryStatusReason",
        lastDebugLogDeliveryTime: "LastDebugLogDeliveryTime",
      },
    },
    { additionalProperties: s.json() },
  );
