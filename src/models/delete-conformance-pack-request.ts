import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteConformancePackRequest = {
  /** Name of the conformance pack you want to delete. */
  conformancePackName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConformancePackRequestSchema: Schema<DeleteConformancePackRequest> =
  s.object<DeleteConformancePackRequest>(
    {
      conformancePackName: s.string(),
      _keysMap: {
        conformancePackName: "ConformancePackName",
      },
    },
    { additionalProperties: s.json() },
  );
