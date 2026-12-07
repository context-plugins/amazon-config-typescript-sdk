import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutConformancePackResponse = {
  /** ARN of the conformance pack. */
  conformancePackArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putConformancePackResponseSchema: Schema<PutConformancePackResponse> =
  s.object<PutConformancePackResponse>(
    {
      conformancePackArn: s.optional(s.string()),
      _keysMap: {
        conformancePackArn: "ConformancePackArn",
      },
    },
    { additionalProperties: s.json() },
  );
