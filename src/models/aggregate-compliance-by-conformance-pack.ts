import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateConformancePackComplianceSchema,
  type AggregateConformancePackCompliance,
} from "./aggregate-conformance-pack-compliance.js";

export type AggregateComplianceByConformancePack = {
  /** The name of the conformance pack. */
  conformancePackName?: string;
  compliance?: AggregateConformancePackCompliance;
  /** The 12-digit Amazon Web Services account ID of the source account. */
  accountId?: string;
  /** The source Amazon Web Services Region from where the data is aggregated. */
  awsRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateComplianceByConformancePackSchema: Schema<AggregateComplianceByConformancePack> =
  s.object<AggregateComplianceByConformancePack>(
    {
      conformancePackName: s.optional(s.string()),
      compliance: s.optional(s.lazy(() => aggregateConformancePackComplianceSchema)),
      accountId: s.optional(s.string()),
      awsRegion: s.optional(s.string()),
      _keysMap: {
        conformancePackName: "ConformancePackName",
        compliance: "Compliance",
        accountId: "AccountId",
        awsRegion: "AwsRegion",
      },
    },
    { additionalProperties: s.json() },
  );
