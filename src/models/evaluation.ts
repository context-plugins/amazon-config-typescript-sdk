import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeEvaluationSchema,
  type ComplianceTypeEvaluation,
} from "./compliance-type-evaluation.js";

export type Evaluation = {
  /** The type of Amazon Web Services resource that was evaluated. */
  complianceResourceType: string;
  /** The ID of the Amazon Web Services resource that was evaluated. */
  complianceResourceId: string;
  /**
   * Indicates whether the Amazon Web Services resource complies with the Config rule that it was
   * evaluated against. For the Evaluation data type, Config supports only the COMPLIANT,
   * NON_COMPLIANT, and NOT_APPLICABLE values. Config does not support the INSUFFICIENT_DATA value
   * for this data type. Similarly, Config does not accept INSUFFICIENT_DATA as the value for
   * ComplianceType from a PutEvaluations request. For example, an Lambda function for a custom
   * Config rule cannot pass an INSUFFICIENT_DATA value to Config.
   */
  complianceType: ComplianceTypeEvaluation;
  /** Supplementary information about how the evaluation determined the compliance. */
  annotation?: string;
  /**
   * The time of the event in Config that triggered the evaluation. For event-based evaluations, the
   * time indicates when Config created the configuration item that triggered the evaluation. For
   * periodic evaluations, the time indicates when Config triggered the evaluation at the frequency
   * that you specified (for example, every 24 hours).
   */
  orderingTimestamp: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationSchema: Schema<Evaluation> = s.object<Evaluation>(
  {
    complianceResourceType: s.string(),
    complianceResourceId: s.string(),
    complianceType: complianceTypeEvaluationSchema,
    annotation: s.optional(s.string()),
    orderingTimestamp: s.dateTime(),
    _keysMap: {
      complianceResourceType: "ComplianceResourceType",
      complianceResourceId: "ComplianceResourceId",
      complianceType: "ComplianceType",
      annotation: "Annotation",
      orderingTimestamp: "OrderingTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
