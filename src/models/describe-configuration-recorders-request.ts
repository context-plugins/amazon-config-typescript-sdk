import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeConfigurationRecordersRequest = {
  /**
   * A list of names of the configuration recorders that you want to specify. When making a request
   * to this operation, you can only specify one configuration recorder.
   */
  configurationRecorderNames?: string[];
  /**
   * For service-linked configuration recorders, you can use the service principal of the linked
   * Amazon Web Services service to specify the configuration recorder. This field is only supported
   * for Amazon Web Services service principals. For third-party service-linked configuration
   * recorders, use Arn instead.
   */
  servicePrincipal?: string;
  /** The Amazon Resource Name (ARN) of the configuration recorder that you want to specify. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConfigurationRecordersRequestSchema: Schema<DescribeConfigurationRecordersRequest> =
  s.object<DescribeConfigurationRecordersRequest>(
    {
      configurationRecorderNames: s.optional(s.array(s.string())),
      servicePrincipal: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        configurationRecorderNames: "ConfigurationRecorderNames",
        servicePrincipal: "ServicePrincipal",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
