import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { remediationExceptionSchema, type RemediationException } from "./remediation-exception.js";

export type DescribeRemediationExceptionsResponse = {
  /** Returns a list of remediation exception objects. */
  remediationExceptions?: RemediationException[];
  /**
   * The nextToken string returned in a previous request that you use to request the next page of
   * results in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRemediationExceptionsResponseSchema: Schema<DescribeRemediationExceptionsResponse> =
  s.object<DescribeRemediationExceptionsResponse>(
    {
      remediationExceptions: s.optional(s.array(s.lazy(() => remediationExceptionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        remediationExceptions: "RemediationExceptions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
