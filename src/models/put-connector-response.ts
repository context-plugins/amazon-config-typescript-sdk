import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutConnectorResponse = {
  /** The Amazon Resource Name (ARN) of the connector. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putConnectorResponseSchema: Schema<PutConnectorResponse> = s.object<PutConnectorResponse>(
  {
    arn: s.string(),
    _keysMap: {
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
