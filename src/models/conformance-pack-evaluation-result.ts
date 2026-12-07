import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeConformancePackEvaluationResultSchema,
  type ComplianceTypeConformancePackEvaluationResult,
} from "./compliance-type-conformance-pack-evaluation-result.js";
import {
  evaluationResultIdentifierSchema,
  type EvaluationResultIdentifier,
} from "./evaluation-result-identifier.js";

export type ConformancePackEvaluationResult = {
  /**
   * The compliance type. The allowed values are COMPLIANT and NON_COMPLIANT. INSUFFICIENT_DATA is
   * not supported.
   */
  complianceType: ComplianceTypeConformancePackEvaluationResult;
  evaluationResultIdentifier: EvaluationResultIdentifier;
  /** The time when Config rule evaluated Amazon Web Services resource. */
  configRuleInvokedTime: Date;
  /** The time when Config recorded the evaluation result. */
  resultRecordedTime: Date;
  /** Supplementary information about how the evaluation determined the compliance. */
  annotation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conformancePackEvaluationResultSchema: Schema<ConformancePackEvaluationResult> =
  s.object<ConformancePackEvaluationResult>(
    {
      complianceType: complianceTypeConformancePackEvaluationResultSchema,
      evaluationResultIdentifier: evaluationResultIdentifierSchema,
      configRuleInvokedTime: s.dateTime(),
      resultRecordedTime: s.dateTime(),
      annotation: s.optional(s.string()),
      _keysMap: {
        complianceType: "ComplianceType",
        evaluationResultIdentifier: "EvaluationResultIdentifier",
        configRuleInvokedTime: "ConfigRuleInvokedTime",
        resultRecordedTime: "ResultRecordedTime",
        annotation: "Annotation",
      },
    },
    { additionalProperties: s.json() },
  );
