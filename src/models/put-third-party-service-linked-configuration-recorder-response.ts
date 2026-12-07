import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutThirdPartyServiceLinkedConfigurationRecorderResponse = {
  /** The Amazon Resource Name (ARN) of the specified configuration recorder. */
  arn: string;
  /** The name of the specified configuration recorder. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putThirdPartyServiceLinkedConfigurationRecorderResponseSchema: Schema<PutThirdPartyServiceLinkedConfigurationRecorderResponse> =
  s.object<PutThirdPartyServiceLinkedConfigurationRecorderResponse>(
    {
      arn: s.string(),
      name: s.string(),
      _keysMap: {
        arn: "Arn",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
