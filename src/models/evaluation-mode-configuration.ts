import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";

export type EvaluationModeConfiguration = {
  /** The mode of an evaluation. The valid values are Detective or Proactive. */
  mode?: Mode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationModeConfigurationSchema: Schema<EvaluationModeConfiguration> =
  s.object<EvaluationModeConfiguration>(
    {
      mode: s.optional(s.lazy(() => modeSchema)),
      _keysMap: {
        mode: "Mode",
      },
    },
    { additionalProperties: s.json() },
  );
