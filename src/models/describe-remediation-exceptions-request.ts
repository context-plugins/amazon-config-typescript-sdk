import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  remediationExceptionResourceKeySchema,
  type RemediationExceptionResourceKey,
} from "./remediation-exception-resource-key.js";

export type DescribeRemediationExceptionsRequest = {
  /** The name of the Config rule. */
  configRuleName: string;
  /**
   * An exception list of resource exception keys to be processed with the current request. Config
   * adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource
   * keys.
   */
  resourceKeys?: RemediationExceptionResourceKey[];
  /**
   * The maximum number of RemediationExceptionResourceKey returned on each page. The default is 25.
   * If you specify 0, Config uses the default.
   */
  limit?: number;
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRemediationExceptionsRequestSchema: Schema<DescribeRemediationExceptionsRequest> =
  s.object<DescribeRemediationExceptionsRequest>(
    {
      configRuleName: s.string(),
      resourceKeys: s.optional(s.array(s.lazy(() => remediationExceptionResourceKeySchema))),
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
