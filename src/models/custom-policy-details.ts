import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomPolicyDetails = {
  /**
   * The runtime system for your Config Custom Policy rule. Guard is a policy-as-code language that
   * allows you to write policies that are enforced by Config Custom Policy rules. For more
   * information about Guard, see the Guard GitHub Repository.
   */
  policyRuntime: string;
  /** The policy definition containing the logic for your Config Custom Policy rule. */
  policyText: string;
  /**
   * The boolean expression for enabling debug logging for your Config Custom Policy rule. The
   * default value is false.
   */
  enableDebugLogDelivery?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customPolicyDetailsSchema: Schema<CustomPolicyDetails> = s.object<CustomPolicyDetails>(
  {
    policyRuntime: s.string(),
    policyText: s.string(),
    enableDebugLogDelivery: s.optional(s.boolean()),
    _keysMap: {
      policyRuntime: "PolicyRuntime",
      policyText: "PolicyText",
      enableDebugLogDelivery: "EnableDebugLogDelivery",
    },
  },
  { additionalProperties: s.json() },
);
