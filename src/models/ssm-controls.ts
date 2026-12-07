import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SsmControls = {
  /**
   * The maximum percentage of remediation actions allowed to run in parallel on the non-compliant
   * resources for that specific rule. You can specify a percentage, such as 10%. The default value
   * is 10.
   */
  concurrentExecutionRatePercentage?: number;
  /**
   * The percentage of errors that are allowed before SSM stops running automations on non-compliant
   * resources for that specific rule. You can specify a percentage of errors, for example 10%. If
   * you do not specifiy a percentage, the default is 50%. For example, if you set the
   * ErrorPercentage to 40% for 10 non-compliant resources, then SSM stops running the automations
   * when the fifth error is received.
   */
  errorPercentage?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssmControlsSchema: Schema<SsmControls> = s.object<SsmControls>(
  {
    concurrentExecutionRatePercentage: s.optional(s.int()),
    errorPercentage: s.optional(s.int()),
    _keysMap: {
      concurrentExecutionRatePercentage: "ConcurrentExecutionRatePercentage",
      errorPercentage: "ErrorPercentage",
    },
  },
  { additionalProperties: s.json() },
);
