import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteConnectorRequest = {
  /** The Amazon Resource Name (ARN) of the connector that you want to delete. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConnectorRequestSchema: Schema<DeleteConnectorRequest> = s.object<DeleteConnectorRequest>(
  {
    arn: s.string(),
    _keysMap: {
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
