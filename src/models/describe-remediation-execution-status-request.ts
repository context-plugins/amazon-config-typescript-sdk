import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceKeySchema, type ResourceKey } from "./resource-key.js";

export type DescribeRemediationExecutionStatusRequest = {
  /** The name of the Config rule. */
  configRuleName: string;
  /**
   * A list of resource keys to be processed with the current request. Each element in the list
   * consists of the resource type and resource ID.
   */
  resourceKeys?: ResourceKey[];
  /**
   * The maximum number of RemediationExecutionStatuses returned on each page. The default is
   * maximum. If you specify 0, Config uses the default.
   */
  limit?: number;
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRemediationExecutionStatusRequestSchema: Schema<DescribeRemediationExecutionStatusRequest> =
  s.object<DescribeRemediationExecutionStatusRequest>(
    {
      configRuleName: s.string(),
      resourceKeys: s.optional(s.array(s.lazy(() => resourceKeySchema))),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configRuleName: "ConfigRuleName",
        resourceKeys: "ResourceKeys",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
