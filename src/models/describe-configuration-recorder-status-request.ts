import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeConfigurationRecorderStatusRequest = {
  /**
   * The name of the configuration recorder. If the name is not specified, the operation returns the
   * status for the customer managed configuration recorder configured for the account, if
   * applicable. When making a request to this operation, you can only specify one configuration
   * recorder.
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

export const describeConfigurationRecorderStatusRequestSchema: Schema<DescribeConfigurationRecorderStatusRequest> =
  s.object<DescribeConfigurationRecorderStatusRequest>(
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
