import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordingGroupSchema, type RecordingGroup } from "./recording-group.js";
import { recordingModeSchema, type RecordingMode } from "./recording-mode.js";
import { recordingScopeSchema, type RecordingScope } from "./recording-scope.js";
import { scopeConfigurationSchema, type ScopeConfiguration } from "./scope-configuration.js";

export type ConfigurationRecorder = {
  /** The Amazon Resource Name (ARN) of the specified configuration recorder. */
  arn?: string;
  /**
   * The name of the configuration recorder. For customer managed configuration recorders, Config
   * automatically assigns the name of "default" when creating a configuration recorder if you do
   * not specify a name at creation time. For service-linked configuration recorders, Config
   * automatically assigns a name that has the prefix "AWSConfigurationRecorderFor" to a new
   * service-linked configuration recorder. Changing the name of a configuration recorder To change
   * the name of the customer managed configuration recorder, you must delete it and create a new
   * customer managed configuration recorder with a new
   */
  name?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role assumed by Config and used by the specified
   * configuration recorder. The server will reject a request without a defined roleARN for the
   * configuration recorder While the API model does not require this field, the server will reject
   * a request without a defined roleARN for the configuration recorder. Policies and compliance
   * results IAM policies and other policies managed in Organizations can impact whether Config has
   * permissions to record configuration changes for your resources. Additionally, rules directly
   * evaluate the configuration of a resource an
   */
  roleArn?: string;
  recordingGroup?: RecordingGroup;
  recordingMode?: RecordingMode;
  /**
   * Specifies whether the ConfigurationItems in scope for the specified configuration recorder are
   * recorded for free (INTERNAL) or if it impacts the costs to your bill (PAID).
   */
  recordingScope?: RecordingScope;
  /**
   * For service-linked configuration recorders, specifies the linked Amazon Web Services service
   * for the configuration recorder.
   */
  servicePrincipal?: string;
  /**
   * The Amazon Resource Name (ARN) of the connector that specifies the connection between a
   * third-party cloud service provider and Config.
   */
  connectorArn?: string;
  scopeConfiguration?: ScopeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationRecorderSchema: Schema<ConfigurationRecorder> = s.object<ConfigurationRecorder>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    recordingGroup: s.optional(s.lazy(() => recordingGroupSchema)),
    recordingMode: s.optional(s.lazy(() => recordingModeSchema)),
    recordingScope: s.optional(s.lazy(() => recordingScopeSchema)),
    servicePrincipal: s.optional(s.string()),
    connectorArn: s.optional(s.string()),
    scopeConfiguration: s.optional(s.lazy(() => scopeConfigurationSchema)),
    _keysMap: {
      roleArn: "roleARN",
    },
  },
  { additionalProperties: s.json() },
);
