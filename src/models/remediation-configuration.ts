import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionControlsSchema, type ExecutionControls } from "./execution-controls.js";
import {
  remediationParameterValueSchema,
  type RemediationParameterValue,
} from "./remediation-parameter-value.js";

export type RemediationConfiguration = {
  /** The name of the Config rule. */
  configRuleName: string;
  /**
   * The type of the target. Target executes remediation. For example, SSM document.
   *
   * @default "SSM_DOCUMENT"
   */
  targetType?: "SSM_DOCUMENT";
  /** Target ID is the name of the SSM document. */
  targetId: string;
  /**
   * Version of the target. For example, version of the SSM document. If you make backward
   * incompatible changes to the SSM document, you must call PutRemediationConfiguration API again
   * to ensure the remediations can run.
   */
  targetVersion?: string;
  /** An object of the RemediationParameterValue. */
  parameters?: Record<string, RemediationParameterValue>;
  /** The type of a resource. */
  resourceType?: string;
  /** The remediation is triggered automatically. */
  automatic?: boolean;
  executionControls?: ExecutionControls;
  /**
   * The maximum number of failed attempts for auto-remediation. If you do not select a number, the
   * default is 5. For example, if you specify MaximumAutomaticAttempts as 5 with
   * RetryAttemptSeconds as 50 seconds, Config will put a RemediationException on your behalf for
   * the failing resource after the 5th failed attempt within 50 seconds.
   */
  maximumAutomaticAttempts?: number;
  /**
   * Time window to determine whether or not to add a remediation exception to prevent infinite
   * remediation attempts. If MaximumAutomaticAttempts remediation attempts have been made under
   * RetryAttemptSeconds, a remediation exception will be added to the resource. If you do not
   * select a number, the default is 60 seconds. For example, if you specify RetryAttemptSeconds as
   * 50 seconds and MaximumAutomaticAttempts as 5, Config will run auto-remediations 5 times within
   * 50 seconds before adding a remediation exception to the resource.
   */
  retryAttemptSeconds?: number;
  /** Amazon Resource Name (ARN) of remediation configuration. */
  arn?: string;
  /** Name of the service that owns the service-linked rule, if applicable. */
  createdByService?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remediationConfigurationSchema: Schema<RemediationConfiguration> =
  s.object<RemediationConfiguration>(
    {
      configRuleName: s.string(),
      targetType: s.defaulted(s.literal("SSM_DOCUMENT"), "SSM_DOCUMENT"),
      targetId: s.string(),
      targetVersion: s.optional(s.string()),
      parameters: s.optional(
        s.record(
          s.string(),
          s.lazy(() => remediationParameterValueSchema),
        ),
      ),
      resourceType: s.optional(s.string()),
      automatic: s.optional(s.boolean()),
      executionControls: s.optional(s.lazy(() => executionControlsSchema)),
      maximumAutomaticAttempts: s.optional(s.int()),
      retryAttemptSeconds: s.optional(s.int()),
      arn: s.optional(s.string()),
      createdByService: s.optional(s.string()),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        targetType: "TargetType",
        targetId: "TargetId",
        targetVersion: "TargetVersion",
        parameters: "Parameters",
        resourceType: "ResourceType",
        automatic: "Automatic",
        executionControls: "ExecutionControls",
        maximumAutomaticAttempts: "MaximumAutomaticAttempts",
        retryAttemptSeconds: "RetryAttemptSeconds",
        arn: "Arn",
        createdByService: "CreatedByService",
      },
    },
    { additionalProperties: s.json() },
  );
