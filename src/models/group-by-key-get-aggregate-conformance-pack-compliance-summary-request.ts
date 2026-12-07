import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Groups the result based on Amazon Web Services account ID or Amazon Web Services Region. */
export const GroupByKeyGetAggregateConformancePackComplianceSummaryRequest = {
  AccountId: "ACCOUNT_ID",
  AwsRegion: "AWS_REGION",
} as const;
export type GroupByKeyGetAggregateConformancePackComplianceSummaryRequest =
  | (typeof GroupByKeyGetAggregateConformancePackComplianceSummaryRequest)[keyof typeof GroupByKeyGetAggregateConformancePackComplianceSummaryRequest]
  | (string & {});

export const groupByKeyGetAggregateConformancePackComplianceSummaryRequestSchema: EnumSchema<GroupByKeyGetAggregateConformancePackComplianceSummaryRequest> =
  s.enumOf<GroupByKeyGetAggregateConformancePackComplianceSummaryRequest>(
    GroupByKeyGetAggregateConformancePackComplianceSummaryRequest,
  );
