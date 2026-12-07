import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeExternalEvaluationSchema,
  type ComplianceTypeExternalEvaluation,
} from "./compliance-type-external-evaluation.js";

export type ExternalEvaluation = {
  /** The evaluated compliance resource type. Config accepts AWS::::Account resource type. */
  complianceResourceType: string;
  /** The evaluated compliance resource ID. Config accepts only Amazon Web Services account ID. */
  complianceResourceId: string;
  /**
   * The compliance of the Amazon Web Services resource. The valid values are COMPLIANT,
   * NON_COMPLIANT, and NOT_APPLICABLE.
   */
  complianceType: ComplianceTypeExternalEvaluation;
  /**
   * Supplementary information about the reason of compliance. For example, this task was completed
   * on a specific date.
   */
  annotation?: string;
  /** The time when the compliance was recorded. */
  orderingTimestamp: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalEvaluationSchema: Schema<ExternalEvaluation> = s.object<ExternalEvaluation>(
  {
    complianceResourceType: s.string(),
    complianceResourceId: s.string(),
    complianceType: complianceTypeExternalEvaluationSchema,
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
