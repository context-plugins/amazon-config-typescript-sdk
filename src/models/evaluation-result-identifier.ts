import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationResultQualifierSchema,
  type EvaluationResultQualifier,
} from "./evaluation-result-qualifier.js";

export type EvaluationResultIdentifier = {
  evaluationResultQualifier?: EvaluationResultQualifier;
  /**
   * The time of the event that triggered the evaluation of your Amazon Web Services resources. The
   * time can indicate when Config delivered a configuration item change notification, or it can
   * indicate when Config delivered the configuration snapshot, depending on which event triggered
   * the evaluation.
   */
  orderingTimestamp?: Date;
  /** A Unique ID for an evaluation result. */
  resourceEvaluationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationResultIdentifierSchema: Schema<EvaluationResultIdentifier> =
  s.object<EvaluationResultIdentifier>(
    {
      evaluationResultQualifier: s.optional(s.lazy(() => evaluationResultQualifierSchema)),
      orderingTimestamp: s.optional(s.dateTime()),
      resourceEvaluationId: s.optional(s.string()),
      _keysMap: {
        evaluationResultQualifier: "EvaluationResultQualifier",
        orderingTimestamp: "OrderingTimestamp",
        resourceEvaluationId: "ResourceEvaluationId",
      },
    },
    { additionalProperties: s.json() },
  );
