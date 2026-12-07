import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceGetResourceEvaluationSummaryResponseSchema,
  type ComplianceGetResourceEvaluationSummaryResponse,
} from "./compliance-get-resource-evaluation-summary-response.js";
import { evaluationContextSchema, type EvaluationContext } from "./evaluation-context.js";
import {
  evaluationModeGetResourceEvaluationSummaryResponseSchema,
  type EvaluationModeGetResourceEvaluationSummaryResponse,
} from "./evaluation-mode-get-resource-evaluation-summary-response.js";
import { evaluationStatusSchema, type EvaluationStatus } from "./evaluation-status.js";
import { resourceDetailsSchema, type ResourceDetails } from "./resource-details.js";

export type GetResourceEvaluationSummaryResponse = {
  /**
   * The unique ResourceEvaluationId of Amazon Web Services resource execution for which you want to
   * retrieve the evaluation summary.
   */
  resourceEvaluationId?: string;
  /**
   * Lists results of the mode that you requested to retrieve the resource evaluation summary. The
   * valid values are Detective or Proactive.
   */
  evaluationMode?: EvaluationModeGetResourceEvaluationSummaryResponse;
  evaluationStatus?: EvaluationStatus;
  /**
   * The start timestamp when Config rule starts evaluating compliance for the provided resource
   * details.
   */
  evaluationStartTimestamp?: Date;
  /** The compliance status of the resource evaluation summary. */
  compliance?: ComplianceGetResourceEvaluationSummaryResponse;
  evaluationContext?: EvaluationContext;
  resourceDetails?: ResourceDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceEvaluationSummaryResponseSchema: Schema<GetResourceEvaluationSummaryResponse> =
  s.object<GetResourceEvaluationSummaryResponse>(
    {
      resourceEvaluationId: s.optional(s.string()),
      evaluationMode: s.optional(s.lazy(() => evaluationModeGetResourceEvaluationSummaryResponseSchema)),
      evaluationStatus: s.optional(s.lazy(() => evaluationStatusSchema)),
      evaluationStartTimestamp: s.optional(s.dateTime()),
      compliance: s.optional(s.lazy(() => complianceGetResourceEvaluationSummaryResponseSchema)),
      evaluationContext: s.optional(s.lazy(() => evaluationContextSchema)),
      resourceDetails: s.optional(s.lazy(() => resourceDetailsSchema)),
      _keysMap: {
        resourceEvaluationId: "ResourceEvaluationId",
        evaluationMode: "EvaluationMode",
        evaluationStatus: "EvaluationStatus",
        evaluationStartTimestamp: "EvaluationStartTimestamp",
        compliance: "Compliance",
        evaluationContext: "EvaluationContext",
        resourceDetails: "ResourceDetails",
      },
    },
    { additionalProperties: s.json() },
  );
