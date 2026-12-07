import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ssmControlsSchema, type SsmControls } from "./ssm-controls.js";

export type ExecutionControls = {
  ssmControls?: SsmControls;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionControlsSchema: Schema<ExecutionControls> = s.object<ExecutionControls>(
  {
    ssmControls: s.optional(s.lazy(() => ssmControlsSchema)),
    _keysMap: {
      ssmControls: "SsmControls",
    },
  },
  { additionalProperties: s.json() },
);
