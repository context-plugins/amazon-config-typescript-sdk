import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteServiceLinkedConfigurationRecorderRequest = {
  /**
   * The service principal of the Amazon Web Services service for the service-linked configuration
   * recorder that you want to delete. This field is only supported for Amazon Web Services service
   * principals. For third-party service-linked configuration recorders, use Arn instead.
   */
  servicePrincipal?: string;
  /**
   * The Amazon Resource Name (ARN) of the service-linked configuration recorder that you want to
   * delete. For third-party service-linked configuration recorders, you must use Arn. You must
   * specify exactly one of Arn or ServicePrincipal.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteServiceLinkedConfigurationRecorderRequestSchema: Schema<DeleteServiceLinkedConfigurationRecorderRequest> =
  s.object<DeleteServiceLinkedConfigurationRecorderRequest>(
    {
      servicePrincipal: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        servicePrincipal: "ServicePrincipal",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
