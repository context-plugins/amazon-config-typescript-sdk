import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorSchema, type Connector } from "./connector.js";

export type GetConnectorResponse = {
  connector: Connector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectorResponseSchema: Schema<GetConnectorResponse> = s.object<GetConnectorResponse>(
  {
    connector: connectorSchema,
    _keysMap: {
      connector: "Connector",
    },
  },
  { additionalProperties: s.json() },
);
