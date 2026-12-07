import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Groups the result based on ACCOUNT_ID or AWS_REGION. */
export const GroupByKey = {
  AccountId: "ACCOUNT_ID",
  AwsRegion: "AWS_REGION",
} as const;
export type GroupByKey = (typeof GroupByKey)[keyof typeof GroupByKey] | (string & {});

export const groupByKeySchema: EnumSchema<GroupByKey> = s.enumOf<GroupByKey>(GroupByKey);
