import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeAggregateEvaluationResultSchema,
  type ComplianceTypeAggregateEvaluationResult,
} from "./compliance-type-aggregate-evaluation-result.js";
import {
  evaluationResultIdentifierSchema,
  type EvaluationResultIdentifier,
} from "./evaluation-result-identifier.js";

export type AggregateEvaluationResult = {
  evaluationResultIdentifier?: EvaluationResultIdentifier;
  /**
   * The resource compliance status. For the AggregationEvaluationResult data type, Config supports
   * only the COMPLIANT and NON_COMPLIANT. Config does not support the NOT_APPLICABLE and
   * INSUFFICIENT_DATA value.
   */
  complianceType?: ComplianceTypeAggregateEvaluationResult;
  /** The time when Config recorded the aggregate evaluation result. */
  resultRecordedTime?: Date;
  /** The time when the Config rule evaluated the Amazon Web Services resource. */
  configRuleInvokedTime?: Date;
  /** Supplementary information about how the agrregate evaluation determined the compliance. */
  annotation?: string;
  /** The 12-digit account ID of the source account. */
  accountId?: string;
  /** The source region from where the data is aggregated. */
  awsRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateEvaluationResultSchema: Schema<AggregateEvaluationResult> =
  s.object<AggregateEvaluationResult>(
    {
      evaluationResultIdentifier: s.optional(s.lazy(() => evaluationResultIdentifierSchema)),
      complianceType: s.optional(s.lazy(() => complianceTypeAggregateEvaluationResultSchema)),
      resultRecordedTime: s.optional(s.dateTime()),
      configRuleInvokedTime: s.optional(s.dateTime()),
      annotation: s.optional(s.string()),
      accountId: s.optional(s.string()),
      awsRegion: s.optional(s.string()),
      _keysMap: {
        evaluationResultIdentifier: "EvaluationResultIdentifier",
        complianceType: "ComplianceType",
        resultRecordedTime: "ResultRecordedTime",
        configRuleInvokedTime: "ConfigRuleInvokedTime",
        annotation: "Annotation",
        accountId: "AccountId",
        awsRegion: "AwsRegion",
      },
    },
    { additionalProperties: s.json() },
  );
