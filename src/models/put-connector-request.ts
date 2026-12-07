import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorConfigurationSchema, type ConnectorConfiguration } from "./connector-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutConnectorRequest = {
  connectorConfiguration: ConnectorConfiguration;
  /**
   * The tags for the connector. Each tag consists of a key and an optional value, both of which you
   * define.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putConnectorRequestSchema: Schema<PutConnectorRequest> = s.object<PutConnectorRequest>(
  {
    connectorConfiguration: connectorConfigurationSchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      connectorConfiguration: "ConnectorConfiguration",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
