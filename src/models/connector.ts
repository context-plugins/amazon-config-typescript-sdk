import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorConfigurationSchema, type ConnectorConfiguration } from "./connector-configuration.js";

export type Connector = {
  /** The name of the connector. */
  name: string;
  /** The Amazon Resource Name (ARN) of the connector. */
  arn: string;
  connectorConfiguration: ConnectorConfiguration;
  /** The date and time that the connector was created. */
  createdTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorSchema: Schema<Connector> = s.object<Connector>(
  {
    name: s.string(),
    arn: s.string(),
    connectorConfiguration: connectorConfigurationSchema,
    createdTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
