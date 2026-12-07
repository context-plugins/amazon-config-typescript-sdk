import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceKeySchema, type ResourceKey } from "./resource-key.js";

export type StartRemediationExecutionRequest = {
  /** The list of names of Config rules that you want to run remediation execution for. */
  configRuleName: string;
  /**
   * A list of resource keys to be processed with the current request. Each element in the list
   * consists of the resource type and resource ID.
   */
  resourceKeys: ResourceKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startRemediationExecutionRequestSchema: Schema<StartRemediationExecutionRequest> =
  s.object<StartRemediationExecutionRequest>(
    {
      configRuleName: s.string(),
      resourceKeys: s.array(s.lazy(() => resourceKeySchema)),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        resourceKeys: "ResourceKeys",
      },
    },
    { additionalProperties: s.json() },
  );
