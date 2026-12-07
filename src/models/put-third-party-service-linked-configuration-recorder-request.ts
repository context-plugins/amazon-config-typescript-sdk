import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeConfigurationSchema, type ScopeConfiguration } from "./scope-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutThirdPartyServiceLinkedConfigurationRecorderRequest = {
  /**
   * The service principal of the Amazon Web Services service for the service-linked configuration
   * recorder that you want to create.
   */
  servicePrincipal: string;
  /**
   * The Amazon Resource Name (ARN) of the connector that specifies the connection between the
   * third-party cloud service provider and Config. The specified connector must exist.
   */
  connectorArn: string;
  scopeConfiguration: ScopeConfiguration;
  /**
   * The tags for a service-linked configuration recorder. Each tag consists of a key and an
   * optional value, both of which you define.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putThirdPartyServiceLinkedConfigurationRecorderRequestSchema: Schema<PutThirdPartyServiceLinkedConfigurationRecorderRequest> =
  s.object<PutThirdPartyServiceLinkedConfigurationRecorderRequest>(
    {
      servicePrincipal: s.string(),
      connectorArn: s.string(),
      scopeConfiguration: scopeConfigurationSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        servicePrincipal: "ServicePrincipal",
        connectorArn: "ConnectorArn",
        scopeConfiguration: "ScopeConfiguration",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
