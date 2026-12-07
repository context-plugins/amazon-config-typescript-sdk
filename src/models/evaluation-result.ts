import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeEvaluationResultSchema,
  type ComplianceTypeEvaluationResult,
} from "./compliance-type-evaluation-result.js";
import {
  evaluationResultIdentifierSchema,
  type EvaluationResultIdentifier,
} from "./evaluation-result-identifier.js";

export type EvaluationResult = {
  evaluationResultIdentifier?: EvaluationResultIdentifier;
  /**
   * Indicates whether the Amazon Web Services resource complies with the Config rule that evaluated
   * it. For the EvaluationResult data type, Config supports only the COMPLIANT, NON_COMPLIANT, and
   * NOT_APPLICABLE values. Config does not support the INSUFFICIENT_DATA value for the
   * EvaluationResult data type.
   */
  complianceType?: ComplianceTypeEvaluationResult;
  /** The time when Config recorded the evaluation result. */
  resultRecordedTime?: Date;
  /** The time when the Config rule evaluated the Amazon Web Services resource. */
  configRuleInvokedTime?: Date;
  /** Supplementary information about how the evaluation determined the compliance. */
  annotation?: string;
  /**
   * An encrypted token that associates an evaluation with an Config rule. The token identifies the
   * rule, the Amazon Web Services resource being evaluated, and the event that triggered the
   * evaluation.
   */
  resultToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationResultSchema: Schema<EvaluationResult> = s.object<EvaluationResult>(
  {
    evaluationResultIdentifier: s.optional(s.lazy(() => evaluationResultIdentifierSchema)),
    complianceType: s.optional(s.lazy(() => complianceTypeEvaluationResultSchema)),
    resultRecordedTime: s.optional(s.dateTime()),
    configRuleInvokedTime: s.optional(s.dateTime()),
    annotation: s.optional(s.string()),
    resultToken: s.optional(s.string()),
    _keysMap: {
      evaluationResultIdentifier: "EvaluationResultIdentifier",
      complianceType: "ComplianceType",
      resultRecordedTime: "ResultRecordedTime",
      configRuleInvokedTime: "ConfigRuleInvokedTime",
      annotation: "Annotation",
      resultToken: "ResultToken",
    },
  },
  { additionalProperties: s.json() },
);
