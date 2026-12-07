import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  remediationExecutionStatusSchema,
  type RemediationExecutionStatus,
} from "./remediation-execution-status.js";

export type DescribeRemediationExecutionStatusResponse = {
  /** Returns a list of remediation execution statuses objects. */
  remediationExecutionStatuses?: RemediationExecutionStatus[];
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRemediationExecutionStatusResponseSchema: Schema<DescribeRemediationExecutionStatusResponse> =
  s.object<DescribeRemediationExecutionStatusResponse>(
    {
      remediationExecutionStatuses: s.optional(s.array(s.lazy(() => remediationExecutionStatusSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        remediationExecutionStatuses: "RemediationExecutionStatuses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
