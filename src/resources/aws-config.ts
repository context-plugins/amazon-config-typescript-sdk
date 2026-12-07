import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetBatchGetResourceConfigSchema,
  type XAmzTargetBatchGetResourceConfig,
} from "../models/xamz-target-batch-get-resource-config.js";
import {
  xAmzTargetDeleteAggregationAuthorizationSchema,
  type XAmzTargetDeleteAggregationAuthorization,
} from "../models/xamz-target-delete-aggregation-authorization.js";
import {
  xAmzTargetDeleteConfigRuleSchema,
  type XAmzTargetDeleteConfigRule,
} from "../models/xamz-target-delete-config-rule.js";
import {
  xAmzTargetDeleteConfigurationAggregatorSchema,
  type XAmzTargetDeleteConfigurationAggregator,
} from "../models/xamz-target-delete-configuration-aggregator.js";
import {
  xAmzTargetDeleteConfigurationRecorderSchema,
  type XAmzTargetDeleteConfigurationRecorder,
} from "../models/xamz-target-delete-configuration-recorder.js";
import {
  xAmzTargetDeleteConformancePackSchema,
  type XAmzTargetDeleteConformancePack,
} from "../models/xamz-target-delete-conformance-pack.js";
import {
  xAmzTargetDeleteDeliveryChannelSchema,
  type XAmzTargetDeleteDeliveryChannel,
} from "../models/xamz-target-delete-delivery-channel.js";
import {
  xAmzTargetDeleteEvaluationResultsSchema,
  type XAmzTargetDeleteEvaluationResults,
} from "../models/xamz-target-delete-evaluation-results.js";
import {
  xAmzTargetDeleteOrganizationConfigRuleSchema,
  type XAmzTargetDeleteOrganizationConfigRule,
} from "../models/xamz-target-delete-organization-config-rule.js";
import {
  xAmzTargetDeleteOrganizationConformancePackSchema,
  type XAmzTargetDeleteOrganizationConformancePack,
} from "../models/xamz-target-delete-organization-conformance-pack.js";
import {
  xAmzTargetDeletePendingAggregationRequestSchema,
  type XAmzTargetDeletePendingAggregationRequest,
} from "../models/xamz-target-delete-pending-aggregation-request.js";
import {
  xAmzTargetDeleteRemediationConfigurationSchema,
  type XAmzTargetDeleteRemediationConfiguration,
} from "../models/xamz-target-delete-remediation-configuration.js";
import {
  xAmzTargetDeleteRemediationExceptionsSchema,
  type XAmzTargetDeleteRemediationExceptions,
} from "../models/xamz-target-delete-remediation-exceptions.js";
import {
  xAmzTargetDeleteResourceConfigSchema,
  type XAmzTargetDeleteResourceConfig,
} from "../models/xamz-target-delete-resource-config.js";
import {
  xAmzTargetDeleteRetentionConfigurationSchema,
  type XAmzTargetDeleteRetentionConfiguration,
} from "../models/xamz-target-delete-retention-configuration.js";
import {
  xAmzTargetDeleteStoredQuerySchema,
  type XAmzTargetDeleteStoredQuery,
} from "../models/xamz-target-delete-stored-query.js";
import {
  xAmzTargetDeliverConfigSnapshotSchema,
  type XAmzTargetDeliverConfigSnapshot,
} from "../models/xamz-target-deliver-config-snapshot.js";
import {
  xAmzTargetDescribeAggregateComplianceByConfigRulesSchema,
  type XAmzTargetDescribeAggregateComplianceByConfigRules,
} from "../models/xamz-target-describe-aggregate-compliance-by-config-rules.js";
import {
  xAmzTargetDescribeAggregateComplianceByConformancePacksSchema,
  type XAmzTargetDescribeAggregateComplianceByConformancePacks,
} from "../models/xamz-target-describe-aggregate-compliance-by-conformance-packs.js";
import {
  xAmzTargetDescribeAggregationAuthorizationsSchema,
  type XAmzTargetDescribeAggregationAuthorizations,
} from "../models/xamz-target-describe-aggregation-authorizations.js";
import {
  xAmzTargetDescribeComplianceByConfigRuleSchema,
  type XAmzTargetDescribeComplianceByConfigRule,
} from "../models/xamz-target-describe-compliance-by-config-rule.js";
import {
  xAmzTargetDescribeComplianceByResourceSchema,
  type XAmzTargetDescribeComplianceByResource,
} from "../models/xamz-target-describe-compliance-by-resource.js";
import {
  xAmzTargetDescribeConfigRuleEvaluationStatusSchema,
  type XAmzTargetDescribeConfigRuleEvaluationStatus,
} from "../models/xamz-target-describe-config-rule-evaluation-status.js";
import {
  xAmzTargetDescribeConfigRulesSchema,
  type XAmzTargetDescribeConfigRules,
} from "../models/xamz-target-describe-config-rules.js";
import {
  xAmzTargetDescribeConfigurationAggregatorSourcesStatusSchema,
  type XAmzTargetDescribeConfigurationAggregatorSourcesStatus,
} from "../models/xamz-target-describe-configuration-aggregator-sources-status.js";
import {
  xAmzTargetDescribeConfigurationAggregatorsSchema,
  type XAmzTargetDescribeConfigurationAggregators,
} from "../models/xamz-target-describe-configuration-aggregators.js";
import {
  xAmzTargetDescribeConfigurationRecorderStatusSchema,
  type XAmzTargetDescribeConfigurationRecorderStatus,
} from "../models/xamz-target-describe-configuration-recorder-status.js";
import {
  xAmzTargetDescribeConfigurationRecordersSchema,
  type XAmzTargetDescribeConfigurationRecorders,
} from "../models/xamz-target-describe-configuration-recorders.js";
import {
  xAmzTargetDescribeConformancePackComplianceSchema,
  type XAmzTargetDescribeConformancePackCompliance,
} from "../models/xamz-target-describe-conformance-pack-compliance.js";
import {
  xAmzTargetDescribeConformancePackStatusSchema,
  type XAmzTargetDescribeConformancePackStatus,
} from "../models/xamz-target-describe-conformance-pack-status.js";
import {
  xAmzTargetDescribeConformancePacksSchema,
  type XAmzTargetDescribeConformancePacks,
} from "../models/xamz-target-describe-conformance-packs.js";
import {
  xAmzTargetDescribeDeliveryChannelStatusSchema,
  type XAmzTargetDescribeDeliveryChannelStatus,
} from "../models/xamz-target-describe-delivery-channel-status.js";
import {
  xAmzTargetDescribeDeliveryChannelsSchema,
  type XAmzTargetDescribeDeliveryChannels,
} from "../models/xamz-target-describe-delivery-channels.js";
import {
  xAmzTargetDescribeOrganizationConfigRuleStatusesSchema,
  type XAmzTargetDescribeOrganizationConfigRuleStatuses,
} from "../models/xamz-target-describe-organization-config-rule-statuses.js";
import {
  xAmzTargetDescribeOrganizationConfigRulesSchema,
  type XAmzTargetDescribeOrganizationConfigRules,
} from "../models/xamz-target-describe-organization-config-rules.js";
import {
  xAmzTargetDescribeOrganizationConformancePackStatusesSchema,
  type XAmzTargetDescribeOrganizationConformancePackStatuses,
} from "../models/xamz-target-describe-organization-conformance-pack-statuses.js";
import {
  xAmzTargetDescribeOrganizationConformancePacksSchema,
  type XAmzTargetDescribeOrganizationConformancePacks,
} from "../models/xamz-target-describe-organization-conformance-packs.js";
import {
  xAmzTargetDescribePendingAggregationRequestsSchema,
  type XAmzTargetDescribePendingAggregationRequests,
} from "../models/xamz-target-describe-pending-aggregation-requests.js";
import {
  xAmzTargetDescribeRemediationConfigurationsSchema,
  type XAmzTargetDescribeRemediationConfigurations,
} from "../models/xamz-target-describe-remediation-configurations.js";
import {
  xAmzTargetDescribeRemediationExceptionsSchema,
  type XAmzTargetDescribeRemediationExceptions,
} from "../models/xamz-target-describe-remediation-exceptions.js";
import {
  xAmzTargetDescribeRemediationExecutionStatusSchema,
  type XAmzTargetDescribeRemediationExecutionStatus,
} from "../models/xamz-target-describe-remediation-execution-status.js";
import {
  xAmzTargetDescribeRetentionConfigurationsSchema,
  type XAmzTargetDescribeRetentionConfigurations,
} from "../models/xamz-target-describe-retention-configurations.js";
import {
  xAmzTargetGetAggregateComplianceDetailsByConfigRuleSchema,
  type XAmzTargetGetAggregateComplianceDetailsByConfigRule,
} from "../models/xamz-target-get-aggregate-compliance-details-by-config-rule.js";
import {
  xAmzTargetGetAggregateConfigRuleComplianceSummarySchema,
  type XAmzTargetGetAggregateConfigRuleComplianceSummary,
} from "../models/xamz-target-get-aggregate-config-rule-compliance-summary.js";
import {
  xAmzTargetGetAggregateConformancePackComplianceSummarySchema,
  type XAmzTargetGetAggregateConformancePackComplianceSummary,
} from "../models/xamz-target-get-aggregate-conformance-pack-compliance-summary.js";
import {
  xAmzTargetGetAggregateDiscoveredResourceCountsSchema,
  type XAmzTargetGetAggregateDiscoveredResourceCounts,
} from "../models/xamz-target-get-aggregate-discovered-resource-counts.js";
import {
  xAmzTargetGetAggregateResourceConfigSchema,
  type XAmzTargetGetAggregateResourceConfig,
} from "../models/xamz-target-get-aggregate-resource-config.js";
import {
  xAmzTargetGetComplianceDetailsByConfigRuleSchema,
  type XAmzTargetGetComplianceDetailsByConfigRule,
} from "../models/xamz-target-get-compliance-details-by-config-rule.js";
import {
  xAmzTargetGetComplianceDetailsByResourceSchema,
  type XAmzTargetGetComplianceDetailsByResource,
} from "../models/xamz-target-get-compliance-details-by-resource.js";
import {
  xAmzTargetGetComplianceSummaryByConfigRuleSchema,
  type XAmzTargetGetComplianceSummaryByConfigRule,
} from "../models/xamz-target-get-compliance-summary-by-config-rule.js";
import {
  xAmzTargetGetComplianceSummaryByResourceTypeSchema,
  type XAmzTargetGetComplianceSummaryByResourceType,
} from "../models/xamz-target-get-compliance-summary-by-resource-type.js";
import {
  xAmzTargetGetConformancePackComplianceDetailsSchema,
  type XAmzTargetGetConformancePackComplianceDetails,
} from "../models/xamz-target-get-conformance-pack-compliance-details.js";
import {
  xAmzTargetGetConformancePackComplianceSummarySchema,
  type XAmzTargetGetConformancePackComplianceSummary,
} from "../models/xamz-target-get-conformance-pack-compliance-summary.js";
import {
  xAmzTargetGetCustomRulePolicySchema,
  type XAmzTargetGetCustomRulePolicy,
} from "../models/xamz-target-get-custom-rule-policy.js";
import {
  xAmzTargetGetDiscoveredResourceCountsSchema,
  type XAmzTargetGetDiscoveredResourceCounts,
} from "../models/xamz-target-get-discovered-resource-counts.js";
import {
  xAmzTargetGetOrganizationConfigRuleDetailedStatusSchema,
  type XAmzTargetGetOrganizationConfigRuleDetailedStatus,
} from "../models/xamz-target-get-organization-config-rule-detailed-status.js";
import {
  xAmzTargetGetOrganizationConformancePackDetailedStatusSchema,
  type XAmzTargetGetOrganizationConformancePackDetailedStatus,
} from "../models/xamz-target-get-organization-conformance-pack-detailed-status.js";
import {
  xAmzTargetGetOrganizationCustomRulePolicySchema,
  type XAmzTargetGetOrganizationCustomRulePolicy,
} from "../models/xamz-target-get-organization-custom-rule-policy.js";
import {
  xAmzTargetGetResourceConfigHistorySchema,
  type XAmzTargetGetResourceConfigHistory,
} from "../models/xamz-target-get-resource-config-history.js";
import {
  xAmzTargetGetResourceEvaluationSummarySchema,
  type XAmzTargetGetResourceEvaluationSummary,
} from "../models/xamz-target-get-resource-evaluation-summary.js";
import {
  xAmzTargetGetStoredQuerySchema,
  type XAmzTargetGetStoredQuery,
} from "../models/xamz-target-get-stored-query.js";
import {
  xAmzTargetListAggregateDiscoveredResourcesSchema,
  type XAmzTargetListAggregateDiscoveredResources,
} from "../models/xamz-target-list-aggregate-discovered-resources.js";
import {
  xAmzTargetListConformancePackComplianceScoresSchema,
  type XAmzTargetListConformancePackComplianceScores,
} from "../models/xamz-target-list-conformance-pack-compliance-scores.js";
import {
  xAmzTargetListDiscoveredResourcesSchema,
  type XAmzTargetListDiscoveredResources,
} from "../models/xamz-target-list-discovered-resources.js";
import {
  xAmzTargetListResourceEvaluationsSchema,
  type XAmzTargetListResourceEvaluations,
} from "../models/xamz-target-list-resource-evaluations.js";
import {
  xAmzTargetListStoredQueriesSchema,
  type XAmzTargetListStoredQueries,
} from "../models/xamz-target-list-stored-queries.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetPutAggregationAuthorizationSchema,
  type XAmzTargetPutAggregationAuthorization,
} from "../models/xamz-target-put-aggregation-authorization.js";
import {
  xAmzTargetPutConfigRuleSchema,
  type XAmzTargetPutConfigRule,
} from "../models/xamz-target-put-config-rule.js";
import {
  xAmzTargetPutConfigurationAggregatorSchema,
  type XAmzTargetPutConfigurationAggregator,
} from "../models/xamz-target-put-configuration-aggregator.js";
import {
  xAmzTargetPutConfigurationRecorderSchema,
  type XAmzTargetPutConfigurationRecorder,
} from "../models/xamz-target-put-configuration-recorder.js";
import {
  xAmzTargetPutConformancePackSchema,
  type XAmzTargetPutConformancePack,
} from "../models/xamz-target-put-conformance-pack.js";
import {
  xAmzTargetPutDeliveryChannelSchema,
  type XAmzTargetPutDeliveryChannel,
} from "../models/xamz-target-put-delivery-channel.js";
import {
  xAmzTargetPutEvaluationsSchema,
  type XAmzTargetPutEvaluations,
} from "../models/xamz-target-put-evaluations.js";
import {
  xAmzTargetPutExternalEvaluationSchema,
  type XAmzTargetPutExternalEvaluation,
} from "../models/xamz-target-put-external-evaluation.js";
import {
  xAmzTargetPutOrganizationConfigRuleSchema,
  type XAmzTargetPutOrganizationConfigRule,
} from "../models/xamz-target-put-organization-config-rule.js";
import {
  xAmzTargetPutOrganizationConformancePackSchema,
  type XAmzTargetPutOrganizationConformancePack,
} from "../models/xamz-target-put-organization-conformance-pack.js";
import {
  xAmzTargetPutRemediationConfigurationsSchema,
  type XAmzTargetPutRemediationConfigurations,
} from "../models/xamz-target-put-remediation-configurations.js";
import {
  xAmzTargetPutRemediationExceptionsSchema,
  type XAmzTargetPutRemediationExceptions,
} from "../models/xamz-target-put-remediation-exceptions.js";
import {
  xAmzTargetPutResourceConfigSchema,
  type XAmzTargetPutResourceConfig,
} from "../models/xamz-target-put-resource-config.js";
import {
  xAmzTargetPutRetentionConfigurationSchema,
  type XAmzTargetPutRetentionConfiguration,
} from "../models/xamz-target-put-retention-configuration.js";
import {
  xAmzTargetPutStoredQuerySchema,
  type XAmzTargetPutStoredQuery,
} from "../models/xamz-target-put-stored-query.js";
import {
  xAmzTargetSelectAggregateResourceConfigSchema,
  type XAmzTargetSelectAggregateResourceConfig,
} from "../models/xamz-target-select-aggregate-resource-config.js";
import {
  xAmzTargetSelectResourceConfigSchema,
  type XAmzTargetSelectResourceConfig,
} from "../models/xamz-target-select-resource-config.js";
import {
  xAmzTargetStartConfigRulesEvaluationSchema,
  type XAmzTargetStartConfigRulesEvaluation,
} from "../models/xamz-target-start-config-rules-evaluation.js";
import {
  xAmzTargetStartConfigurationRecorderSchema,
  type XAmzTargetStartConfigurationRecorder,
} from "../models/xamz-target-start-configuration-recorder.js";
import {
  xAmzTargetStartRemediationExecutionSchema,
  type XAmzTargetStartRemediationExecution,
} from "../models/xamz-target-start-remediation-execution.js";
import {
  xAmzTargetStartResourceEvaluationSchema,
  type XAmzTargetStartResourceEvaluation,
} from "../models/xamz-target-start-resource-evaluation.js";
import {
  xAmzTargetStopConfigurationRecorderSchema,
  type XAmzTargetStopConfigurationRecorder,
} from "../models/xamz-target-stop-configuration-recorder.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AwsConfig {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Aggregate Resource Config
   *
   * @remarks
   * Returns the current configuration items for resources that are present in your Config
   * aggregator. The operation also returns a list of resources that are not processed in the
   * current request. If there are no unprocessed resources, the operation returns an empty
   * unprocessedResourceIdentifiers list. The API does not return results for deleted resources. The
   * API does not return tags and relationships.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.BatchGetAggregateResourceConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetAggregateResourceConfig(
    request: AwsConfig.BatchGetAggregateResourceConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.BatchGetAggregateResourceConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetAggregateResourceConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.BatchGetAggregateResourceConfigError,
      },
      options,
    );
  }

  /**
   * Batch Get Resource Config
   *
   * @remarks
   * Returns the BaseConfigurationItem for one or more requested resources. The operation also
   * returns a list of resources that are not processed in the current request. If there are no
   * unprocessed resources, the operation returns an empty unprocessedResourceKeys list. The API
   * does not return results for deleted resources. The API does not return any tags for the
   * requested resources. This information is filtered out of the supplementaryConfiguration section
   * of the API response.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.BatchGetResourceConfigError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetResourceConfig(
    request: AwsConfig.BatchGetResourceConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.BatchGetResourceConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetResourceConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchGetResourceConfigSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.BatchGetResourceConfigError,
      },
      options,
    );
  }

  /**
   * Delete Aggregation Authorization
   *
   * @remarks
   * Deletes the authorization granted to the specified configuration aggregator account in a
   * specified region.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteAggregationAuthorizationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAggregationAuthorization(
    request: AwsConfig.DeleteAggregationAuthorizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteAggregationAuthorizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAggregationAuthorization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteAggregationAuthorizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteAggregationAuthorizationError,
      },
      options,
    );
  }

  /**
   * Delete Config Rule
   *
   * @remarks
   * Deletes the specified Config rule and all of its evaluation results. Config sets the state of a
   * rule to DELETING until the deletion is complete. You cannot update a rule while it is in this
   * state. If you make a PutConfigRule or DeleteConfigRule request for the rule, you will receive a
   * ResourceInUseException. You can check the state of a rule by using the DescribeConfigRules
   * request. Recommendation: Consider excluding the AWS::Config::ResourceCompliance resource type
   * from recording before deleting rules Deleting rules creates configuration items (CIs) for
   * AWS::Config::ResourceCompliance that can affect your costs for the configuration recorder. If
   * you are deleting rules which evaluate a large number of resource types, this can lead to a
   * spike in the number of CIs recorded. To avoid the associated costs, you can opt to disable
   * recording for the AWS::Config::ResourceCompliance resource type before deleting rules, and
   * re-enable recording after the rules have been deleted. However, since deleting rules is an
   * asynchronous process, it might take an hour or more to complete. During the time when recording
   * is disabled for AWS::Config::ResourceCompliance, rule evaluations will not be recorde
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteConfigRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConfigRule(
    request: AwsConfig.DeleteConfigRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteConfigRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteConfigRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteConfigRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteConfigRuleError,
      },
      options,
    );
  }

  /**
   * Delete Configuration Aggregator
   *
   * @remarks
   * Deletes the specified configuration aggregator and the aggregated data associated with the
   * aggregator.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteConfigurationAggregatorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConfigurationAggregator(
    request: AwsConfig.DeleteConfigurationAggregatorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteConfigurationAggregatorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteConfigurationAggregator"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteConfigurationAggregatorSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteConfigurationAggregatorError,
      },
      options,
    );
  }

  /**
   * Delete Configuration Recorder
   *
   * @remarks
   * Deletes the customer managed configuration recorder. This operation does not delete the
   * configuration information that was previously recorded. You will be able to access the
   * previously recorded information by using the GetResourceConfigHistory operation, but you will
   * not be able to access this information in the Config console until you have created a new
   * customer managed configuration recorder.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteConfigurationRecorderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConfigurationRecorder(
    request: AwsConfig.DeleteConfigurationRecorderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteConfigurationRecorderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteConfigurationRecorder"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteConfigurationRecorderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteConfigurationRecorderError,
      },
      options,
    );
  }

  /**
   * Delete Conformance Pack
   *
   * @remarks
   * Deletes the specified conformance pack and all the Config rules, remediation actions, and all
   * evaluation results within that conformance pack. Config sets the conformance pack to
   * DELETE_IN_PROGRESS until the deletion is complete. You cannot update a conformance pack while
   * it is in this state. Recommendation: Consider excluding the AWS::Config::ResourceCompliance
   * resource type from recording before deleting rules Deleting rules creates configuration items
   * (CIs) for AWS::Config::ResourceCompliance that can affect your costs for the configuration
   * recorder. If you are deleting rules which evaluate a large number of resource types, this can
   * lead to a spike in the number of CIs recorded. To avoid the associated costs, you can opt to
   * disable recording for the AWS::Config::ResourceCompliance resource type before deleting rules,
   * and re-enable recording after the rules have been deleted. However, since deleting rules is an
   * asynchronous process, it might take an hour or more to complete. During the time when recording
   * is disabled for AWS::Config::ResourceCompliance, rule evaluations will not be recorded in the
   * associated resource’s history.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteConformancePackError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConformancePack(
    request: AwsConfig.DeleteConformancePackRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteConformancePackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteConformancePack"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteConformancePackSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteConformancePackError,
      },
      options,
    );
  }

  /**
   * Delete Delivery Channel
   *
   * @remarks
   * Deletes the delivery channel. Before you can delete the delivery channel, you must stop the
   * customer managed configuration recorder. You can use the StopConfigurationRecorder operation to
   * stop the customer managed configuration recorder.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteDeliveryChannelError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDeliveryChannel(
    request: AwsConfig.DeleteDeliveryChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteDeliveryChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDeliveryChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDeliveryChannelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteDeliveryChannelError,
      },
      options,
    );
  }

  /**
   * Delete Evaluation Results
   *
   * @remarks
   * Deletes the evaluation results for the specified Config rule. You can specify one Config rule
   * per request. After you delete the evaluation results, you can call the
   * StartConfigRulesEvaluation API to start evaluating your Amazon Web Services resources against
   * the rule.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteEvaluationResultsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEvaluationResults(
    request: AwsConfig.DeleteEvaluationResultsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteEvaluationResultsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEvaluationResults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteEvaluationResultsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteEvaluationResultsError,
      },
      options,
    );
  }

  /**
   * Delete Organization Config Rule
   *
   * @remarks
   * Deletes the specified organization Config rule and all of its evaluation results from all
   * member accounts in that organization. Only a management account and a delegated administrator
   * account can delete an organization Config rule. When calling this API with a delegated
   * administrator, you must ensure Organizations ListDelegatedAdministrator permissions are added.
   * Config sets the state of a rule to DELETE_IN_PROGRESS until the deletion is complete. You
   * cannot update a rule while it is in this state. Recommendation: Consider excluding the
   * AWS::Config::ResourceCompliance resource type from recording before deleting rules Deleting
   * rules creates configuration items (CIs) for AWS::Config::ResourceCompliance that can affect
   * your costs for the configuration recorder. If you are deleting rules which evaluate a large
   * number of resource types, this can lead to a spike in the number of CIs recorded. To avoid the
   * associated costs, you can opt to disable recording for the AWS::Config::ResourceCompliance
   * resource type before deleting rules, and re-enable recording after the rules have been deleted.
   * However, since deleting rules is an asynchronous process, it might take an hour or more to
   * complete
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteOrganizationConfigRuleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteOrganizationConfigRule(
    request: AwsConfig.DeleteOrganizationConfigRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteOrganizationConfigRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteOrganizationConfigRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteOrganizationConfigRuleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteOrganizationConfigRuleError,
      },
      options,
    );
  }

  /**
   * Delete Organization Conformance Pack
   *
   * @remarks
   * Deletes the specified organization conformance pack and all of the Config rules and remediation
   * actions from all member accounts in that organization. Only a management account or a delegated
   * administrator account can delete an organization conformance pack. When calling this API with a
   * delegated administrator, you must ensure Organizations ListDelegatedAdministrator permissions
   * are added. Config sets the state of a conformance pack to DELETE_IN_PROGRESS until the deletion
   * is complete. You cannot update a conformance pack while it is in this state. Recommendation:
   * Consider excluding the AWS::Config::ResourceCompliance resource type from recording before
   * deleting rules Deleting rules creates configuration items (CIs) for
   * AWS::Config::ResourceCompliance that can affect your costs for the configuration recorder. If
   * you are deleting rules which evaluate a large number of resource types, this can lead to a
   * spike in the number of CIs recorded. To avoid the associated costs, you can opt to disable
   * recording for the AWS::Config::ResourceCompliance resource type before deleting rules, and
   * re-enable recording after the rules have been deleted. However, since deleting rules is an
   * asynchronous
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteOrganizationConformancePackError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteOrganizationConformancePack(
    request: AwsConfig.DeleteOrganizationConformancePackRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteOrganizationConformancePackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteOrganizationConformancePack"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteOrganizationConformancePackSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteOrganizationConformancePackError,
      },
      options,
    );
  }

  /**
   * Delete Pending Aggregation Request
   *
   * @remarks
   * Deletes pending authorization requests for a specified aggregator account in a specified
   * region.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeletePendingAggregationRequestError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePendingAggregationRequest(
    request: AwsConfig.DeletePendingAggregationRequestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeletePendingAggregationRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePendingAggregationRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeletePendingAggregationRequestSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeletePendingAggregationRequestError,
      },
      options,
    );
  }

  /**
   * Delete Remediation Configuration
   *
   * @remarks
   * Deletes the remediation configuration.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteRemediationConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRemediationConfiguration(
    request: AwsConfig.DeleteRemediationConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteRemediationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRemediationConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteRemediationConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteRemediationConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Remediation Exceptions
   *
   * @remarks
   * Deletes one or more remediation exceptions mentioned in the resource keys. Config generates a
   * remediation exception when a problem occurs executing a remediation action to a specific
   * resource. Remediation exceptions blocks auto-remediation until the exception is cleared.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteRemediationExceptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRemediationExceptions(
    request: AwsConfig.DeleteRemediationExceptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteRemediationExceptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRemediationExceptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteRemediationExceptionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteRemediationExceptionsError,
      },
      options,
    );
  }

  /**
   * Delete Resource Config
   *
   * @remarks
   * Records the configuration state for a custom resource that has been deleted. This API records a
   * new ConfigurationItem with a ResourceDeleted status. You can retrieve the ConfigurationItems
   * recorded for this resource in your Config History.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteResourceConfigError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteResourceConfig(
    request: AwsConfig.DeleteResourceConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteResourceConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteResourceConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteResourceConfigSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteResourceConfigError,
      },
      options,
    );
  }

  /**
   * Delete Retention Configuration
   *
   * @remarks
   * Deletes the retention configuration.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteRetentionConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRetentionConfiguration(
    request: AwsConfig.DeleteRetentionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteRetentionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRetentionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteRetentionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteRetentionConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Stored Query
   *
   * @remarks
   * Deletes the stored query for a single Amazon Web Services account and a single Amazon Web
   * Services Region.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeleteStoredQueryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteStoredQuery(
    request: AwsConfig.DeleteStoredQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeleteStoredQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteStoredQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteStoredQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeleteStoredQueryError,
      },
      options,
    );
  }

  /**
   * Deliver Config Snapshot
   *
   * @remarks
   * Schedules delivery of a configuration snapshot to the Amazon S3 bucket in the specified
   * delivery channel. After the delivery has started, Config sends the following notifications
   * using an Amazon SNS topic that you have specified. Notification of the start of the delivery.
   * Notification of the completion of the delivery, if the delivery was successfully completed.
   * Notification of delivery failure, if the delivery failed.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DeliverConfigSnapshotError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deliverConfigSnapshot(
    request: AwsConfig.DeliverConfigSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DeliverConfigSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeliverConfigSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeliverConfigSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DeliverConfigSnapshotError,
      },
      options,
    );
  }

  /**
   * Describe Aggregate Compliance By Config Rules
   *
   * @remarks
   * Returns a list of compliant and noncompliant rules with the number of resources for compliant
   * and noncompliant rules. Does not display rules that do not have compliance results. The results
   * can return an empty result page, but if you have a nextToken, the results are displayed on the
   * next page.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeAggregateComplianceByConfigRulesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAggregateComplianceByConfigRules(
    request: AwsConfig.DescribeAggregateComplianceByConfigRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeAggregateComplianceByConfigRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAggregateComplianceByConfigRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAggregateComplianceByConfigRulesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeAggregateComplianceByConfigRulesError,
      },
      options,
    );
  }

  /**
   * Describe Aggregate Compliance By Conformance Packs
   *
   * @remarks
   * Returns a list of the existing and deleted conformance packs and their associated compliance
   * status with the count of compliant and noncompliant Config rules within each conformance pack.
   * Also returns the total rule count which includes compliant rules, noncompliant rules, and rules
   * that cannot be evaluated due to insufficient data. The results can return an empty result page,
   * but if you have a nextToken, the results are displayed on the next page.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeAggregateComplianceByConformancePacksError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAggregateComplianceByConformancePacks(
    request: AwsConfig.DescribeAggregateComplianceByConformancePacksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeAggregateComplianceByConformancePacksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAggregateComplianceByConformancePacks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAggregateComplianceByConformancePacksSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeAggregateComplianceByConformancePacksError,
      },
      options,
    );
  }

  /**
   * Describe Aggregation Authorizations
   *
   * @remarks
   * Returns a list of authorizations granted to various aggregator accounts and regions.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeAggregationAuthorizationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAggregationAuthorizations(
    request: AwsConfig.DescribeAggregationAuthorizationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeAggregationAuthorizationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAggregationAuthorizations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAggregationAuthorizationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeAggregationAuthorizationsError,
      },
      options,
    );
  }

  /**
   * Describe Compliance By Config Rule
   *
   * @remarks
   * Indicates whether the specified Config rules are compliant. If a rule is noncompliant, this
   * operation returns the number of Amazon Web Services resources that do not comply with the rule.
   * A rule is compliant if all of the evaluated resources comply with it. It is noncompliant if any
   * of these resources do not comply. If Config has no current evaluation results for the rule, it
   * returns INSUFFICIENT_DATA. This result might indicate one of the following conditions: Config
   * has never invoked an evaluation for the rule. To check whether it has, use the
   * DescribeConfigRuleEvaluationStatus action to get the LastSuccessfulInvocationTime and
   * LastFailedInvocationTime. The rule's Lambda function is failing to send evaluation results to
   * Config. Verify that the role you assigned to your configuration recorder includes the
   * config:PutEvaluations permission. If the rule is a custom rule, verify that the Lambda
   * execution role includes the config:PutEvaluations permission. The rule's Lambda function has
   * returned NOT_APPLICABLE for all evaluation results. This can occur if the resources were
   * deleted or removed from the rule's scope.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeComplianceByConfigRuleError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeComplianceByConfigRule(
    request: AwsConfig.DescribeComplianceByConfigRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeComplianceByConfigRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeComplianceByConfigRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeComplianceByConfigRuleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeComplianceByConfigRuleError,
      },
      options,
    );
  }

  /**
   * Describe Compliance By Resource
   *
   * @remarks
   * Indicates whether the specified Amazon Web Services resources are compliant. If a resource is
   * noncompliant, this operation returns the number of Config rules that the resource does not
   * comply with. A resource is compliant if it complies with all the Config rules that evaluate it.
   * It is noncompliant if it does not comply with one or more of these rules. If Config has no
   * current evaluation results for the resource, it returns INSUFFICIENT_DATA. This result might
   * indicate one of the following conditions about the rules that evaluate the resource: Config has
   * never invoked an evaluation for the rule. To check whether it has, use the
   * DescribeConfigRuleEvaluationStatus action to get the LastSuccessfulInvocationTime and
   * LastFailedInvocationTime. The rule's Lambda function is failing to send evaluation results to
   * Config. Verify that the role that you assigned to your configuration recorder includes the
   * config:PutEvaluations permission. If the rule is a custom rule, verify that the Lambda
   * execution role includes the config:PutEvaluations permission. The rule's Lambda function has
   * returned NOT_APPLICABLE for all evaluation results. This can occur if the resources were
   * deleted or removed from
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeComplianceByResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeComplianceByResource(
    request: AwsConfig.DescribeComplianceByResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeComplianceByResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeComplianceByResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeComplianceByResourceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeComplianceByResourceError,
      },
      options,
    );
  }

  /**
   * Describe Config Rule Evaluation Status
   *
   * @remarks
   * Returns status information for each of your Config managed rules. The status includes
   * information such as the last time Config invoked the rule, the last time Config failed to
   * invoke the rule, and the related error for the last failure.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeConfigRuleEvaluationStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConfigRuleEvaluationStatus(
    request: AwsConfig.DescribeConfigRuleEvaluationStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeConfigRuleEvaluationStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConfigRuleEvaluationStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConfigRuleEvaluationStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeConfigRuleEvaluationStatusError,
      },
      options,
    );
  }

  /**
   * Describe Config Rules
   *
   * @remarks
   * Returns details about your Config rules.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeConfigRulesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConfigRules(
    request: AwsConfig.DescribeConfigRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeConfigRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConfigRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeConfigRulesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeConfigRulesError,
      },
      options,
    );
  }

  /**
   * Describe Configuration Aggregator Sources Status
   *
   * @remarks
   * Returns status information for sources within an aggregator. The status includes information
   * about the last time Config verified authorization between the source account and an aggregator
   * account. In case of a failure, the status contains the related error code or message.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeConfigurationAggregatorSourcesStatusError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConfigurationAggregatorSourcesStatus(
    request: AwsConfig.DescribeConfigurationAggregatorSourcesStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeConfigurationAggregatorSourcesStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConfigurationAggregatorSourcesStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConfigurationAggregatorSourcesStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeConfigurationAggregatorSourcesStatusError,
      },
      options,
    );
  }

  /**
   * Describe Configuration Aggregators
   *
   * @remarks
   * Returns the details of one or more configuration aggregators. If the configuration aggregator
   * is not specified, this operation returns the details for all the configuration aggregators
   * associated with the account.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeConfigurationAggregatorsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConfigurationAggregators(
    request: AwsConfig.DescribeConfigurationAggregatorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeConfigurationAggregatorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConfigurationAggregators"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConfigurationAggregatorsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeConfigurationAggregatorsError,
      },
      options,
    );
  }

  /**
   * Describe Configuration Recorder Status
   *
   * @remarks
   * Returns the current status of the configuration recorder you specify as well as the status of
   * the last recording event for the configuration recorders. For a detailed status of recording
   * events over time, add your Config events to Amazon CloudWatch metrics and use CloudWatch
   * metrics. If a configuration recorder is not specified, this operation returns the status for
   * the customer managed configuration recorder configured for the account, if applicable. When
   * making a request to this operation, you can only specify one configuration recorder.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeConfigurationRecorderStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConfigurationRecorderStatus(
    request: AwsConfig.DescribeConfigurationRecorderStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeConfigurationRecorderStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConfigurationRecorderStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConfigurationRecorderStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeConfigurationRecorderStatusError,
      },
      options,
    );
  }

  /**
   * Describe Configuration Recorders
   *
   * @remarks
   * Returns details for the configuration recorder you specify. If a configuration recorder is not
   * specified, this operation returns details for the customer managed configuration recorder
   * configured for the account, if applicable. When making a request to this operation, you can
   * only specify one configuration recorder.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeConfigurationRecordersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConfigurationRecorders(
    request: AwsConfig.DescribeConfigurationRecordersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeConfigurationRecordersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConfigurationRecorders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConfigurationRecordersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeConfigurationRecordersError,
      },
      options,
    );
  }

  /**
   * Describe Conformance Pack Compliance
   *
   * @remarks
   * Returns compliance details for each rule in that conformance pack. You must provide exact rule
   * names.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeConformancePackComplianceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConformancePackCompliance(
    request: AwsConfig.DescribeConformancePackComplianceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeConformancePackComplianceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConformancePackCompliance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConformancePackComplianceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeConformancePackComplianceError,
      },
      options,
    );
  }

  /**
   * Describe Conformance Pack Status
   *
   * @remarks
   * Provides one or more conformance packs deployment status. If there are no conformance packs
   * then you will see an empty result.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeConformancePackStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConformancePackStatus(
    request: AwsConfig.DescribeConformancePackStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeConformancePackStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConformancePackStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConformancePackStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeConformancePackStatusError,
      },
      options,
    );
  }

  /**
   * Describe Conformance Packs
   *
   * @remarks
   * Returns a list of one or more conformance packs.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeConformancePacksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConformancePacks(
    request: AwsConfig.DescribeConformancePacksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeConformancePacksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConformancePacks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConformancePacksSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeConformancePacksError,
      },
      options,
    );
  }

  /**
   * Describe Delivery Channel Status
   *
   * @remarks
   * Returns the current status of the specified delivery channel. If a delivery channel is not
   * specified, this operation returns the current status of all delivery channels associated with
   * the account. Currently, you can specify only one delivery channel per region in your account.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeDeliveryChannelStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDeliveryChannelStatus(
    request: AwsConfig.DescribeDeliveryChannelStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeDeliveryChannelStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDeliveryChannelStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDeliveryChannelStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeDeliveryChannelStatusError,
      },
      options,
    );
  }

  /**
   * Describe Delivery Channels
   *
   * @remarks
   * Returns details about the specified delivery channel. If a delivery channel is not specified,
   * this operation returns the details of all delivery channels associated with the account.
   * Currently, you can specify only one delivery channel per region in your account.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeDeliveryChannelsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDeliveryChannels(
    request: AwsConfig.DescribeDeliveryChannelsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeDeliveryChannelsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDeliveryChannels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDeliveryChannelsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeDeliveryChannelsError,
      },
      options,
    );
  }

  /**
   * Describe Organization Config Rule Statuses
   *
   * @remarks
   * Provides organization Config rule deployment status for an organization. The status is not
   * considered successful until organization Config rule is successfully deployed in all the member
   * accounts with an exception of excluded accounts. When you specify the limit and the next token,
   * you receive a paginated response. Limit and next token are not applicable if you specify
   * organization Config rule names. It is only applicable, when you request all the organization
   * Config rules.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeOrganizationConfigRuleStatusesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeOrganizationConfigRuleStatuses(
    request: AwsConfig.DescribeOrganizationConfigRuleStatusesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeOrganizationConfigRuleStatusesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeOrganizationConfigRuleStatuses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeOrganizationConfigRuleStatusesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeOrganizationConfigRuleStatusesError,
      },
      options,
    );
  }

  /**
   * Describe Organization Config Rules
   *
   * @remarks
   * Returns a list of organization Config rules. When you specify the limit and the next token, you
   * receive a paginated response. Limit and next token are not applicable if you specify
   * organization Config rule names. It is only applicable, when you request all the organization
   * Config rules. For accounts within an organization If you deploy an organizational rule or
   * conformance pack in an organization administrator account, and then establish a delegated
   * administrator and deploy an organizational rule or conformance pack in the delegated
   * administrator account, you won't be able to see the organizational rule or conformance pack in
   * the organization administrator account from the delegated administrator account or see the
   * organizational rule or conformance pack in the delegated administrator account from
   * organization administrator account. The DescribeOrganizationConfigRules and
   * DescribeOrganizationConformancePacks APIs can only see and interact with the
   * organization-related resource that were deployed from within the account calling those APIs.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeOrganizationConfigRulesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeOrganizationConfigRules(
    request: AwsConfig.DescribeOrganizationConfigRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeOrganizationConfigRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeOrganizationConfigRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeOrganizationConfigRulesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeOrganizationConfigRulesError,
      },
      options,
    );
  }

  /**
   * Describe Organization Conformance Pack Statuses
   *
   * @remarks
   * Provides organization conformance pack deployment status for an organization. The status is not
   * considered successful until organization conformance pack is successfully deployed in all the
   * member accounts with an exception of excluded accounts. When you specify the limit and the next
   * token, you receive a paginated response. Limit and next token are not applicable if you specify
   * organization conformance pack names. They are only applicable, when you request all the
   * organization conformance packs.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeOrganizationConformancePackStatusesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeOrganizationConformancePackStatuses(
    request: AwsConfig.DescribeOrganizationConformancePackStatusesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeOrganizationConformancePackStatusesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeOrganizationConformancePackStatuses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeOrganizationConformancePackStatusesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeOrganizationConformancePackStatusesError,
      },
      options,
    );
  }

  /**
   * Describe Organization Conformance Packs
   *
   * @remarks
   * Returns a list of organization conformance packs. When you specify the limit and the next
   * token, you receive a paginated response. Limit and next token are not applicable if you specify
   * organization conformance packs names. They are only applicable, when you request all the
   * organization conformance packs. For accounts within an organization If you deploy an
   * organizational rule or conformance pack in an organization administrator account, and then
   * establish a delegated administrator and deploy an organizational rule or conformance pack in
   * the delegated administrator account, you won't be able to see the organizational rule or
   * conformance pack in the organization administrator account from the delegated administrator
   * account or see the organizational rule or conformance pack in the delegated administrator
   * account from organization administrator account. The DescribeOrganizationConfigRules and
   * DescribeOrganizationConformancePacks APIs can only see and interact with the
   * organization-related resource that were deployed from within the account calling those APIs.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeOrganizationConformancePacksError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeOrganizationConformancePacks(
    request: AwsConfig.DescribeOrganizationConformancePacksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeOrganizationConformancePacksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeOrganizationConformancePacks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeOrganizationConformancePacksSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeOrganizationConformancePacksError,
      },
      options,
    );
  }

  /**
   * Describe Pending Aggregation Requests
   *
   * @remarks
   * Returns a list of all pending aggregation requests.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribePendingAggregationRequestsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePendingAggregationRequests(
    request: AwsConfig.DescribePendingAggregationRequestsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribePendingAggregationRequestsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePendingAggregationRequests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribePendingAggregationRequestsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribePendingAggregationRequestsError,
      },
      options,
    );
  }

  /**
   * Describe Remediation Configurations
   *
   * @remarks
   * Returns the details of one or more remediation configurations.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRemediationConfigurations(
    request: AwsConfig.DescribeRemediationConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRemediationConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRemediationConfigurationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Remediation Exceptions
   *
   * @remarks
   * Returns the details of one or more remediation exceptions. A detailed view of a remediation
   * exception for a set of resources that includes an explanation of an exception and the time when
   * the exception will be deleted. When you specify the limit and the next token, you receive a
   * paginated response. Config generates a remediation exception when a problem occurs executing a
   * remediation action to a specific resource. Remediation exceptions blocks auto-remediation until
   * the exception is cleared. When you specify the limit and the next token, you receive a
   * paginated response. Limit and next token are not applicable if you request resources in batch.
   * It is only applicable, when you request all resources.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeRemediationExceptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRemediationExceptions(
    request: AwsConfig.DescribeRemediationExceptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeRemediationExceptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRemediationExceptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRemediationExceptionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeRemediationExceptionsError,
      },
      options,
    );
  }

  /**
   * Describe Remediation Execution Status
   *
   * @remarks
   * Provides a detailed view of a Remediation Execution for a set of resources including state,
   * timestamps for when steps for the remediation execution occur, and any error messages for steps
   * that have failed. When you specify the limit and the next token, you receive a paginated
   * response.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeRemediationExecutionStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRemediationExecutionStatus(
    request: AwsConfig.DescribeRemediationExecutionStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeRemediationExecutionStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRemediationExecutionStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRemediationExecutionStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeRemediationExecutionStatusError,
      },
      options,
    );
  }

  /**
   * Describe Retention Configurations
   *
   * @remarks
   * Returns the details of one or more retention configurations. If the retention configuration
   * name is not specified, this operation returns the details for all the retention configurations
   * for that account. Currently, Config supports only one retention configuration per region in
   * your account.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.DescribeRetentionConfigurationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRetentionConfigurations(
    request: AwsConfig.DescribeRetentionConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.DescribeRetentionConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRetentionConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRetentionConfigurationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.DescribeRetentionConfigurationsError,
      },
      options,
    );
  }

  /**
   * Get Aggregate Compliance Details By Config Rule
   *
   * @remarks
   * Returns the evaluation results for the specified Config rule for a specific resource in a rule.
   * The results indicate which Amazon Web Services resources were evaluated by the rule, when each
   * resource was last evaluated, and whether each resource complies with the rule. The results can
   * return an empty result page. But if you have a nextToken, the results are displayed on the next
   * page.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetAggregateComplianceDetailsByConfigRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAggregateComplianceDetailsByConfigRule(
    request: AwsConfig.GetAggregateComplianceDetailsByConfigRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetAggregateComplianceDetailsByConfigRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAggregateComplianceDetailsByConfigRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetAggregateComplianceDetailsByConfigRuleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetAggregateComplianceDetailsByConfigRuleError,
      },
      options,
    );
  }

  /**
   * Get Aggregate Config Rule Compliance Summary
   *
   * @remarks
   * Returns the number of compliant and noncompliant rules for one or more accounts and regions in
   * an aggregator. The results can return an empty result page, but if you have a nextToken, the
   * results are displayed on the next page.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetAggregateConfigRuleComplianceSummaryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAggregateConfigRuleComplianceSummary(
    request: AwsConfig.GetAggregateConfigRuleComplianceSummaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetAggregateConfigRuleComplianceSummaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAggregateConfigRuleComplianceSummary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetAggregateConfigRuleComplianceSummarySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetAggregateConfigRuleComplianceSummaryError,
      },
      options,
    );
  }

  /**
   * Get Aggregate Conformance Pack Compliance Summary
   *
   * @remarks
   * Returns the count of compliant and noncompliant conformance packs across all Amazon Web
   * Services accounts and Amazon Web Services Regions in an aggregator. You can filter based on
   * Amazon Web Services account ID or Amazon Web Services Region. The results can return an empty
   * result page, but if you have a nextToken, the results are displayed on the next page.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetAggregateConformancePackComplianceSummaryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAggregateConformancePackComplianceSummary(
    request: AwsConfig.GetAggregateConformancePackComplianceSummaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetAggregateConformancePackComplianceSummaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAggregateConformancePackComplianceSummary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetAggregateConformancePackComplianceSummarySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetAggregateConformancePackComplianceSummaryError,
      },
      options,
    );
  }

  /**
   * Get Aggregate Discovered Resource Counts
   *
   * @remarks
   * Returns the resource counts across accounts and regions that are present in your Config
   * aggregator. You can request the resource counts by providing filters and GroupByKey. For
   * example, if the input contains accountID 12345678910 and region us-east-1 in filters, the API
   * returns the count of resources in account ID 12345678910 and region us-east-1. If the input
   * contains ACCOUNT_ID as a GroupByKey, the API returns resource counts for all source accounts
   * that are present in your aggregator.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetAggregateDiscoveredResourceCountsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAggregateDiscoveredResourceCounts(
    request: AwsConfig.GetAggregateDiscoveredResourceCountsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetAggregateDiscoveredResourceCountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAggregateDiscoveredResourceCounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetAggregateDiscoveredResourceCountsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetAggregateDiscoveredResourceCountsError,
      },
      options,
    );
  }

  /**
   * Get Aggregate Resource Config
   *
   * @remarks
   * Returns configuration item that is aggregated for your specific resource in a specific source
   * account and region. The API does not return results for deleted resources.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetAggregateResourceConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAggregateResourceConfig(
    request: AwsConfig.GetAggregateResourceConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetAggregateResourceConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAggregateResourceConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetAggregateResourceConfigSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetAggregateResourceConfigError,
      },
      options,
    );
  }

  /**
   * Get Compliance Details By Config Rule
   *
   * @remarks
   * Returns the evaluation results for the specified Config rule. The results indicate which Amazon
   * Web Services resources were evaluated by the rule, when each resource was last evaluated, and
   * whether each resource complies with the rule.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetComplianceDetailsByConfigRuleError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getComplianceDetailsByConfigRule(
    request: AwsConfig.GetComplianceDetailsByConfigRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetComplianceDetailsByConfigRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetComplianceDetailsByConfigRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetComplianceDetailsByConfigRuleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetComplianceDetailsByConfigRuleError,
      },
      options,
    );
  }

  /**
   * Get Compliance Details By Resource
   *
   * @remarks
   * Returns the evaluation results for the specified Amazon Web Services resource. The results
   * indicate which Config rules were used to evaluate the resource, when each rule was last
   * invoked, and whether the resource complies with each rule.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetComplianceDetailsByResourceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getComplianceDetailsByResource(
    request: AwsConfig.GetComplianceDetailsByResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetComplianceDetailsByResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetComplianceDetailsByResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetComplianceDetailsByResourceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetComplianceDetailsByResourceError,
      },
      options,
    );
  }

  /**
   * Get Compliance Summary By Config Rule
   *
   * @remarks
   * Returns the number of Config rules that are compliant and noncompliant, up to a maximum of 25
   * for each.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getComplianceSummaryByConfigRule(
    request: AwsConfig.GetComplianceSummaryByConfigRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetComplianceSummaryByConfigRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetComplianceSummaryByConfigRuleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Compliance Summary By Resource Type
   *
   * @remarks
   * Returns the number of resources that are compliant and the number that are noncompliant. You
   * can specify one or more resource types to get these numbers for each resource type. The maximum
   * number returned is 100.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetComplianceSummaryByResourceTypeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getComplianceSummaryByResourceType(
    request: AwsConfig.GetComplianceSummaryByResourceTypeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetComplianceSummaryByResourceTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetComplianceSummaryByResourceType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetComplianceSummaryByResourceTypeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetComplianceSummaryByResourceTypeError,
      },
      options,
    );
  }

  /**
   * Get Conformance Pack Compliance Details
   *
   * @remarks
   * Returns compliance details of a conformance pack for all Amazon Web Services resources that are
   * monitered by conformance pack.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetConformancePackComplianceDetailsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConformancePackComplianceDetails(
    request: AwsConfig.GetConformancePackComplianceDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetConformancePackComplianceDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetConformancePackComplianceDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetConformancePackComplianceDetailsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetConformancePackComplianceDetailsError,
      },
      options,
    );
  }

  /**
   * Get Conformance Pack Compliance Summary
   *
   * @remarks
   * Returns compliance details for the conformance pack based on the cumulative compliance results
   * of all the rules in that conformance pack.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetConformancePackComplianceSummaryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConformancePackComplianceSummary(
    request: AwsConfig.GetConformancePackComplianceSummaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetConformancePackComplianceSummaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetConformancePackComplianceSummary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetConformancePackComplianceSummarySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetConformancePackComplianceSummaryError,
      },
      options,
    );
  }

  /**
   * Get Custom Rule Policy
   *
   * @remarks
   * Returns the policy definition containing the logic for your Config Custom Policy rule.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetCustomRulePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCustomRulePolicy(
    request: AwsConfig.GetCustomRulePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetCustomRulePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCustomRulePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetCustomRulePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetCustomRulePolicyError,
      },
      options,
    );
  }

  /**
   * Get Discovered Resource Counts
   *
   * @remarks
   * Returns the resource types, the number of each resource type, and the total number of resources
   * that Config is recording in this region for your Amazon Web Services account. Example Config is
   * recording three resource types in the US East (Ohio) Region for your account: 25 EC2 instances,
   * 20 IAM users, and 15 S3 buckets. You make a call to the GetDiscoveredResourceCounts action and
   * specify that you want all resource types. Config returns the following: The resource types (EC2
   * instances, IAM users, and S3 buckets). The number of each resource type (25, 20, and 15). The
   * total number of all resources (60). The response is paginated. By default, Config lists 100
   * ResourceCount objects on each page. You can customize this number with the limit parameter. The
   * response includes a nextToken string. To get the next page of results, run the request again
   * and specify the string for the nextToken parameter. If you make a call to the
   * GetDiscoveredResourceCounts action, you might not immediately receive resource counts in the
   * following situations: You are a new Config customer. You just enabled resource recording. It
   * might take a few minutes for Config to record and count your resources. Wait a few
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetDiscoveredResourceCountsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDiscoveredResourceCounts(
    request: AwsConfig.GetDiscoveredResourceCountsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetDiscoveredResourceCountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDiscoveredResourceCounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetDiscoveredResourceCountsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetDiscoveredResourceCountsError,
      },
      options,
    );
  }

  /**
   * Get Organization Config Rule Detailed Status
   *
   * @remarks
   * Returns detailed status for each member account within an organization for a given organization
   * Config rule.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetOrganizationConfigRuleDetailedStatusError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOrganizationConfigRuleDetailedStatus(
    request: AwsConfig.GetOrganizationConfigRuleDetailedStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetOrganizationConfigRuleDetailedStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetOrganizationConfigRuleDetailedStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetOrganizationConfigRuleDetailedStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetOrganizationConfigRuleDetailedStatusError,
      },
      options,
    );
  }

  /**
   * Get Organization Conformance Pack Detailed Status
   *
   * @remarks
   * Returns detailed status for each member account within an organization for a given organization
   * conformance pack.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetOrganizationConformancePackDetailedStatusError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOrganizationConformancePackDetailedStatus(
    request: AwsConfig.GetOrganizationConformancePackDetailedStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetOrganizationConformancePackDetailedStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetOrganizationConformancePackDetailedStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetOrganizationConformancePackDetailedStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetOrganizationConformancePackDetailedStatusError,
      },
      options,
    );
  }

  /**
   * Get Organization Custom Rule Policy
   *
   * @remarks
   * Returns the policy definition containing the logic for your organization Config Custom Policy
   * rule.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetOrganizationCustomRulePolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOrganizationCustomRulePolicy(
    request: AwsConfig.GetOrganizationCustomRulePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetOrganizationCustomRulePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetOrganizationCustomRulePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetOrganizationCustomRulePolicySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetOrganizationCustomRulePolicyError,
      },
      options,
    );
  }

  /**
   * Get Resource Config History
   *
   * @remarks
   * For accurate reporting on the compliance status, you must record the
   * AWS::Config::ResourceCompliance resource type. For more information, see Recording Amazon Web
   * Services Resources in the Config Resources Developer Guide. Returns a list of configurations
   * items (CIs) for the specified resource. Contents The list contains details about each state of
   * the resource during the specified time interval. If you specified a retention period to retain
   * your CIs between a minimum of 30 days and a maximum of 7 years (2557 days), Config returns the
   * CIs for the specified retention period. Pagination The response is paginated. By default,
   * Config returns a limit of 10 configuration items per page. You can customize this number with
   * the limit parameter. The response includes a nextToken string. To get the next page of results,
   * run the request again and specify the string for the nextToken parameter. Each call to the API
   * is limited to span a duration of seven days. It is likely that the number of records returned
   * is smaller than the specified limit. In such cases, you can make another call, using the
   * nextToken.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetResourceConfigHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceConfigHistory(
    request: AwsConfig.GetResourceConfigHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetResourceConfigHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetResourceConfigHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetResourceConfigHistorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetResourceConfigHistoryError,
      },
      options,
    );
  }

  /**
   * Get Resource Evaluation Summary
   *
   * @remarks
   * Returns a summary of resource evaluation for the specified resource evaluation ID from the
   * proactive rules that were run. The results indicate which evaluation context was used to
   * evaluate the rules, which resource details were evaluated, the evaluation mode that was run,
   * and whether the resource details comply with the configuration of the proactive rules. To see
   * additional information about the evaluation result, such as which rule flagged a resource as
   * NON_COMPLIANT, use the GetComplianceDetailsByResource API. For more information, see the
   * Examples section.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetResourceEvaluationSummaryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceEvaluationSummary(
    request: AwsConfig.GetResourceEvaluationSummaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetResourceEvaluationSummaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetResourceEvaluationSummary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetResourceEvaluationSummarySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetResourceEvaluationSummaryError,
      },
      options,
    );
  }

  /**
   * Get Stored Query
   *
   * @remarks
   * Returns the details of a specific stored query.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.GetStoredQueryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStoredQuery(
    request: AwsConfig.GetStoredQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.GetStoredQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetStoredQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetStoredQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.GetStoredQueryError,
      },
      options,
    );
  }

  /**
   * List Aggregate Discovered Resources
   *
   * @remarks
   * Accepts a resource type and returns a list of resource identifiers that are aggregated for a
   * specific resource type across accounts and regions. A resource identifier includes the resource
   * type, ID, (if available) the custom resource name, source account, and source region. You can
   * narrow the results to include only resources that have specific resource IDs, or a resource
   * name, or source account ID, or source region. For example, if the input consists of accountID
   * 12345678910 and the region is us-east-1 for resource type AWS::EC2::Instance then the API
   * returns all the EC2 instance identifiers of accountID 12345678910 and region us-east-1.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.ListAggregateDiscoveredResourcesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAggregateDiscoveredResources(
    request: AwsConfig.ListAggregateDiscoveredResourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.ListAggregateDiscoveredResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAggregateDiscoveredResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAggregateDiscoveredResourcesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.ListAggregateDiscoveredResourcesError,
      },
      options,
    );
  }

  /**
   * List Conformance Pack Compliance Scores
   *
   * @remarks
   * Returns a list of conformance pack compliance scores. A compliance score is the percentage of
   * the number of compliant rule-resource combinations in a conformance pack compared to the number
   * of total possible rule-resource combinations in the conformance pack. This metric provides you
   * with a high-level view of the compliance state of your conformance packs. You can use it to
   * identify, investigate, and understand the level of compliance in your conformance packs.
   * Conformance packs with no evaluation results will have a compliance score of INSUFFICIENT_DATA.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.ListConformancePackComplianceScoresError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConformancePackComplianceScores(
    request: AwsConfig.ListConformancePackComplianceScoresRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.ListConformancePackComplianceScoresError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListConformancePackComplianceScores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListConformancePackComplianceScoresSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.ListConformancePackComplianceScoresError,
      },
      options,
    );
  }

  /**
   * List Discovered Resources
   *
   * @remarks
   * Returns a list of resource resource identifiers for the specified resource types for the
   * resources of that type. A resource identifier includes the resource type, ID, and (if
   * available) the custom resource name. The results consist of resources that Config has
   * discovered, including those that Config is not currently recording. You can narrow the results
   * to include only resources that have specific resource IDs or a resource name. You can specify
   * either resource IDs or a resource name, but not both, in the same request. CloudFormation stack
   * recording behavior in Config When a CloudFormation stack fails to create (for example, it
   * enters the ROLLBACK_FAILED state), Config does not record a configuration item (CI) for that
   * stack. Configuration items are only recorded for stacks that reach the following states:
   * CREATE_COMPLETE UPDATE_COMPLETE UPDATE_ROLLBACK_COMPLETE UPDATE_ROLLBACK_FAILED DELETE_FAILED
   * DELETE_COMPLETE Because no CI is created for a failed stack creation, you won't see
   * configuration history for that stack in Config, even after the stack is deleted. This helps
   * make sure that Config only tracks resources that were successfully provisioned.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.ListDiscoveredResourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDiscoveredResources(
    request: AwsConfig.ListDiscoveredResourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.ListDiscoveredResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDiscoveredResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListDiscoveredResourcesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.ListDiscoveredResourcesError,
      },
      options,
    );
  }

  /**
   * List Resource Evaluations
   *
   * @remarks
   * Returns a list of proactive resource evaluations.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.ListResourceEvaluationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listResourceEvaluations(
    request: AwsConfig.ListResourceEvaluationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.ListResourceEvaluationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListResourceEvaluations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListResourceEvaluationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.ListResourceEvaluationsError,
      },
      options,
    );
  }

  /**
   * List Stored Queries
   *
   * @remarks
   * Lists the stored queries for a single Amazon Web Services account and a single Amazon Web
   * Services Region. The default is 100.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.ListStoredQueriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listStoredQueries(
    request: AwsConfig.ListStoredQueriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.ListStoredQueriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListStoredQueries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListStoredQueriesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.ListStoredQueriesError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * List the tags for Config resource.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: AwsConfig.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Put Aggregation Authorization
   *
   * @remarks
   * Authorizes the aggregator account and region to collect data from the source account and
   * region. Tags are added at creation and cannot be updated with this operation
   * PutAggregationAuthorization is an idempotent API. Subsequent requests won’t create a duplicate
   * resource if one was already created. If a following request has different tags values, Config
   * will ignore these differences and treat it as an idempotent request of the previous. In this
   * case, tags will not be updated, even if they are different. Use TagResource and UntagResource
   * to update tags after creation.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutAggregationAuthorizationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAggregationAuthorization(
    request: AwsConfig.PutAggregationAuthorizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutAggregationAuthorizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutAggregationAuthorization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutAggregationAuthorizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutAggregationAuthorizationError,
      },
      options,
    );
  }

  /**
   * Put Config Rule
   *
   * @remarks
   * Adds or updates an Config rule to evaluate if your Amazon Web Services resources comply with
   * your desired configurations. For information on how many Config rules you can have per account,
   * see Service Limits in the Config Developer Guide. There are two types of rules: Config Managed
   * Rules and Config Custom Rules. You can use PutConfigRule to create both Config Managed Rules
   * and Config Custom Rules. Config Managed Rules are predefined, customizable rules created by
   * Config. For a list of managed rules, see List of Config Managed Rules. If you are adding an
   * Config managed rule, you must specify the rule's identifier for the SourceIdentifier key.
   * Config Custom Rules are rules that you create from scratch. There are two ways to create Config
   * custom rules: with Lambda functions ( Lambda Developer Guide) and with Guard (Guard GitHub
   * Repository), a policy-as-code language. Config custom rules created with Lambda are called
   * Config Custom Lambda Rules and Config custom rules created with Guard are called Config Custom
   * Policy Rules. If you are adding a new Config Custom Lambda rule, you first need to create an
   * Lambda function that the rule invokes to evaluate your resources. When you use PutC
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutConfigRuleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putConfigRule(
    request: AwsConfig.PutConfigRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutConfigRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutConfigRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutConfigRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutConfigRuleError,
      },
      options,
    );
  }

  /**
   * Put Configuration Aggregator
   *
   * @remarks
   * Creates and updates the configuration aggregator with the selected source accounts and regions.
   * The source account can be individual account(s) or an organization. accountIds that are passed
   * will be replaced with existing accounts. If you want to add additional accounts into the
   * aggregator, call DescribeConfigurationAggregators to get the previous accounts and then append
   * new ones. Config should be enabled in source accounts and regions you want to aggregate. If
   * your source type is an organization, you must be signed in to the management account or a
   * registered delegated administrator and all the features must be enabled in your organization.
   * If the caller is a management account, Config calls EnableAwsServiceAccess API to enable
   * integration between Config and Organizations. If the caller is a registered delegated
   * administrator, Config calls ListDelegatedAdministrators API to verify whether the caller is a
   * valid delegated administrator. To register a delegated administrator, see Register a Delegated
   * Administrator in the Config developer guide. Tags are added at creation and cannot be updated
   * with this operation PutConfigurationAggregator is an idempotent API. Subsequent requests wo
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutConfigurationAggregatorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putConfigurationAggregator(
    request: AwsConfig.PutConfigurationAggregatorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutConfigurationAggregatorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutConfigurationAggregator"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutConfigurationAggregatorSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutConfigurationAggregatorError,
      },
      options,
    );
  }

  /**
   * Put Configuration Recorder
   *
   * @remarks
   * Creates or updates the customer managed configuration recorder. You can use this operation to
   * create a new customer managed configuration recorder or to update the roleARN and the
   * recordingGroup for an existing customer managed configuration recorder. To start the customer
   * managed configuration recorder and begin recording configuration changes for the resource types
   * you specify, use the StartConfigurationRecorder operation. For more information, see Working
   * with the Configuration Recorder in the Config Developer Guide. One customer managed
   * configuration recorder per account per Region You can create only one customer managed
   * configuration recorder for each account for each Amazon Web Services Region. Default is to
   * record all supported resource types, excluding the global IAM resource types If you have not
   * specified values for the recordingGroup field, the default for the customer managed
   * configuration recorder is to record all supported resource types, excluding the global IAM
   * resource types: AWS::IAM::Group, AWS::IAM::Policy, AWS::IAM::Role, and AWS::IAM::User. Tags are
   * added at creation and cannot be updated PutConfigurationRecorder is an idempotent API.
   * Subsequent requests won’
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutConfigurationRecorderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putConfigurationRecorder(
    request: AwsConfig.PutConfigurationRecorderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutConfigurationRecorderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutConfigurationRecorder"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutConfigurationRecorderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutConfigurationRecorderError,
      },
      options,
    );
  }

  /**
   * Put Conformance Pack
   *
   * @remarks
   * Creates or updates a conformance pack. A conformance pack is a collection of Config rules that
   * can be easily deployed in an account and a region and across an organization. For information
   * on how many conformance packs you can have per account, see Service Limits in the Config
   * Developer Guide. When you use PutConformancePack to deploy conformance packs in your account,
   * the operation can create Config rules and remediation actions without requiring
   * config:PutConfigRule or config:PutRemediationConfigurations permissions in your account IAM
   * policies. This API uses the AWSServiceRoleForConfigConforms service-linked role in your account
   * to create conformance pack resources. This service-linked role includes the permissions to
   * create Config rules and remediation configurations, even if your account IAM policies
   * explicitly deny these actions. This API creates a service-linked role
   * AWSServiceRoleForConfigConforms in your account. The service-linked role is created only when
   * the role does not exist in your account. You must specify only one of the follow parameters:
   * TemplateS3Uri, TemplateBody or TemplateSSMDocumentDetails. Tags are added at creation and
   * cannot be updated with this operatio
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutConformancePackError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putConformancePack(
    request: AwsConfig.PutConformancePackRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutConformancePackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutConformancePack"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutConformancePackSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutConformancePackError,
      },
      options,
    );
  }

  /**
   * Put Delivery Channel
   *
   * @remarks
   * Creates or updates a delivery channel to deliver configuration information and other compliance
   * information. You can use this operation to create a new delivery channel or to update the
   * Amazon S3 bucket and the Amazon SNS topic of an existing delivery channel. For more
   * information, see Working with the Delivery Channel in the Config Developer Guide. One delivery
   * channel per account per Region You can have only one delivery channel for each account for each
   * Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutDeliveryChannelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putDeliveryChannel(
    request: AwsConfig.PutDeliveryChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutDeliveryChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutDeliveryChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutDeliveryChannelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutDeliveryChannelError,
      },
      options,
    );
  }

  /**
   * Put Evaluations
   *
   * @remarks
   * Used by an Lambda function to deliver evaluation results to Config. This operation is required
   * in every Lambda function that is invoked by an Config rule.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutEvaluationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putEvaluations(
    request: AwsConfig.PutEvaluationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutEvaluationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutEvaluations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutEvaluationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutEvaluationsError,
      },
      options,
    );
  }

  /**
   * Put External Evaluation
   *
   * @remarks
   * Add or updates the evaluations for process checks. This API checks if the rule is a process
   * check when the name of the Config rule is provided.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutExternalEvaluationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putExternalEvaluation(
    request: AwsConfig.PutExternalEvaluationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutExternalEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutExternalEvaluation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutExternalEvaluationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutExternalEvaluationError,
      },
      options,
    );
  }

  /**
   * Put Organization Config Rule
   *
   * @remarks
   * Adds or updates an Config rule for your entire organization to evaluate if your Amazon Web
   * Services resources comply with your desired configurations. For information on how many
   * organization Config rules you can have per account, see Service Limits in the Config Developer
   * Guide. Only a management account and a delegated administrator can create or update an
   * organization Config rule. When calling this API with a delegated administrator, you must ensure
   * Organizations ListDelegatedAdministrator permissions are added. An organization can have up to
   * 3 delegated administrators. This API enables organization service access through the
   * EnableAWSServiceAccess action and creates a service-linked role
   * AWSServiceRoleForConfigMultiAccountSetup in the management or delegated administrator account
   * of your organization. The service-linked role is created only when the role does not exist in
   * the caller account. Config verifies the existence of role with GetRole action. To use this API
   * with delegated administrator, register a delegated administrator by calling Amazon Web Services
   * Organization register-delegated-administrator for config-multiaccountsetup.amazonaws.com. There
   * are two types of rules:
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutOrganizationConfigRuleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putOrganizationConfigRule(
    request: AwsConfig.PutOrganizationConfigRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutOrganizationConfigRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutOrganizationConfigRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutOrganizationConfigRuleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutOrganizationConfigRuleError,
      },
      options,
    );
  }

  /**
   * Put Organization Conformance Pack
   *
   * @remarks
   * Deploys conformance packs across member accounts in an Amazon Web Services Organization. For
   * information on how many organization conformance packs and how many Config rules you can have
   * per account, see Service Limits in the Config Developer Guide. Only a management account and a
   * delegated administrator can call this API. When calling this API with a delegated
   * administrator, you must ensure Organizations ListDelegatedAdministrator permissions are added.
   * An organization can have up to 3 delegated administrators. When you use
   * PutOrganizationConformancePack to deploy conformance packs across member accounts, the
   * operation can create Config rules and remediation actions without requiring
   * config:PutConfigRule or config:PutRemediationConfigurations permissions in member account IAM
   * policies. This API uses the AWSServiceRoleForConfigConforms service-linked role in each member
   * account to create conformance pack resources. This service-linked role includes the permissions
   * to create Config rules and remediation configurations, even if member account IAM policies
   * explicitly deny these actions. This API enables organization service access for
   * config-multiaccountsetup.amazonaws.com through the
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutOrganizationConformancePackError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putOrganizationConformancePack(
    request: AwsConfig.PutOrganizationConformancePackRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutOrganizationConformancePackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutOrganizationConformancePack"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutOrganizationConformancePackSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutOrganizationConformancePackError,
      },
      options,
    );
  }

  /**
   * Put Remediation Configurations
   *
   * @remarks
   * Adds or updates the remediation configuration with a specific Config rule with the selected
   * target or action. The API creates the RemediationConfiguration object for the Config rule. The
   * Config rule must already exist for you to add a remediation configuration. The target (SSM
   * document) must exist and have permissions to use the target. Be aware of backward incompatible
   * changes If you make backward incompatible changes to the SSM document, you must call this again
   * to ensure the remediations can run. This API does not support adding remediation configurations
   * for service-linked Config Rules such as Organization Config rules, the rules deployed by
   * conformance packs, and rules deployed by Amazon Web Services Security Hub. Required fields For
   * manual remediation configuration, you need to provide a value for automationAssumeRole or use a
   * value in the assumeRolefield to remediate your resources. The SSM automation document can use
   * either as long as it maps to a valid parameter. However, for automatic remediation
   * configuration, the only valid assumeRole field value is AutomationAssumeRole and you need to
   * provide a value for AutomationAssumeRole to remediate your resources. Auto remediatio
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutRemediationConfigurationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRemediationConfigurations(
    request: AwsConfig.PutRemediationConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutRemediationConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutRemediationConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutRemediationConfigurationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutRemediationConfigurationsError,
      },
      options,
    );
  }

  /**
   * Put Remediation Exceptions
   *
   * @remarks
   * A remediation exception is when a specified resource is no longer considered for
   * auto-remediation. This API adds a new exception or updates an existing exception for a
   * specified resource with a specified Config rule. Exceptions block auto remediation Config
   * generates a remediation exception when a problem occurs running a remediation action for a
   * specified resource. Remediation exceptions blocks auto-remediation until the exception is
   * cleared. Manual remediation is recommended when placing an exception When placing an exception
   * on an Amazon Web Services resource, it is recommended that remediation is set as manual
   * remediation until the given Config rule for the specified resource evaluates the resource as
   * NON_COMPLIANT. Once the resource has been evaluated as NON_COMPLIANT, you can add remediation
   * exceptions and change the remediation type back from Manual to Auto if you want to use
   * auto-remediation. Otherwise, using auto-remediation before a NON_COMPLIANT evaluation result
   * can delete resources before the exception is applied. Exceptions can only be performed on
   * non-compliant resources Placing an exception can only be performed on resources that are
   * NON_COMPLIANT. If you use this A
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutRemediationExceptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRemediationExceptions(
    request: AwsConfig.PutRemediationExceptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutRemediationExceptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutRemediationExceptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutRemediationExceptionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutRemediationExceptionsError,
      },
      options,
    );
  }

  /**
   * Put Resource Config
   *
   * @remarks
   * Records the configuration state for the resource provided in the request. The configuration
   * state of a resource is represented in Config as Configuration Items. Once this API records the
   * configuration item, you can retrieve the list of configuration items for the custom resource
   * type using existing Config APIs. The custom resource type must be registered with
   * CloudFormation. This API accepts the configuration item registered with CloudFormation. When
   * you call this API, Config only stores configuration state of the resource provided in the
   * request. This API does not change or remediate the configuration of the resource. Write-only
   * schema properites are not recorded as part of the published configuration item.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutResourceConfigError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putResourceConfig(
    request: AwsConfig.PutResourceConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutResourceConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutResourceConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutResourceConfigSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutResourceConfigError,
      },
      options,
    );
  }

  /**
   * Put Retention Configuration
   *
   * @remarks
   * Creates and updates the retention configuration with details about retention period (number of
   * days) that Config stores your historical information. The API creates the
   * RetentionConfiguration object and names the object as default. When you have a
   * RetentionConfiguration object named default, calling the API modifies the default object.
   * Currently, Config supports only one retention configuration per region in your account.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutRetentionConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRetentionConfiguration(
    request: AwsConfig.PutRetentionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutRetentionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutRetentionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutRetentionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutRetentionConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Stored Query
   *
   * @remarks
   * Saves a new query or updates an existing saved query. The QueryName must be unique for a single
   * Amazon Web Services account and a single Amazon Web Services Region. You can create upto 300
   * queries in a single Amazon Web Services account and a single Amazon Web Services Region. Tags
   * are added at creation and cannot be updated PutStoredQuery is an idempotent API. Subsequent
   * requests won’t create a duplicate resource if one was already created. If a following request
   * has different tags values, Config will ignore these differences and treat it as an idempotent
   * request of the previous. In this case, tags will not be updated, even if they are different.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.PutStoredQueryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putStoredQuery(
    request: AwsConfig.PutStoredQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.PutStoredQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutStoredQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutStoredQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.PutStoredQueryError,
      },
      options,
    );
  }

  /**
   * Select Aggregate Resource Config
   *
   * @remarks
   * Accepts a structured query language (SQL) SELECT command and an aggregator to query
   * configuration state of Amazon Web Services resources across multiple accounts and regions,
   * performs the corresponding search, and returns resource configurations matching the properties.
   * For more information about query components, see the Query Components section in the Config
   * Developer Guide. If you run an aggregation query (i.e., using GROUP BY or using aggregate
   * functions such as COUNT; e.g., SELECT resourceId, COUNT(*) WHERE resourceType =
   * 'AWS::IAM::Role' GROUP BY resourceId) and do not specify the MaxResults or the Limit query
   * parameters, the default page size is set to 500. If you run a non-aggregation query (i.e., not
   * using GROUP BY or aggregate function; e.g., SELECT * WHERE resourceType = 'AWS::IAM::Role') and
   * do not specify the MaxResults or the Limit query parameters, the default page size is set to
   * 25.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.SelectAggregateResourceConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  selectAggregateResourceConfig(
    request: AwsConfig.SelectAggregateResourceConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.SelectAggregateResourceConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SelectAggregateResourceConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSelectAggregateResourceConfigSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.SelectAggregateResourceConfigError,
      },
      options,
    );
  }

  /**
   * Select Resource Config
   *
   * @remarks
   * Accepts a structured query language (SQL) SELECT command, performs the corresponding search,
   * and returns resource configurations matching the properties. For more information about query
   * components, see the Query Components section in the Config Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.SelectResourceConfigError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  selectResourceConfig(
    request: AwsConfig.SelectResourceConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.SelectResourceConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SelectResourceConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSelectResourceConfigSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.SelectResourceConfigError,
      },
      options,
    );
  }

  /**
   * Start Config Rules Evaluation
   *
   * @remarks
   * Runs an on-demand evaluation for the specified Config rules against the last known
   * configuration state of the resources. Use StartConfigRulesEvaluation when you want to test that
   * a rule you updated is working as expected. StartConfigRulesEvaluation does not re-record the
   * latest configuration state for your resources. It re-runs an evaluation against the last known
   * state of your resources. You can specify up to 25 Config rules per request. An existing
   * StartConfigRulesEvaluation call for the specified rules must complete before you can call the
   * API again. If you chose to have Config stream to an Amazon SNS topic, you will receive a
   * ConfigRuleEvaluationStarted notification when the evaluation starts. You don't need to call the
   * StartConfigRulesEvaluation API to run an evaluation for a new rule. When you create a rule,
   * Config evaluates your resources against the rule automatically. The StartConfigRulesEvaluation
   * API is useful if you want to run on-demand evaluations, such as the following example: You have
   * a custom rule that evaluates your IAM resources every 24 hours. You update your Lambda function
   * to add additional conditions to your rule. Instead of waiting for the next periodic eva
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.StartConfigRulesEvaluationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startConfigRulesEvaluation(
    request: AwsConfig.StartConfigRulesEvaluationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.StartConfigRulesEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartConfigRulesEvaluation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartConfigRulesEvaluationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.StartConfigRulesEvaluationError,
      },
      options,
    );
  }

  /**
   * Start Configuration Recorder
   *
   * @remarks
   * Starts the customer managed configuration recorder. The customer managed configuration recorder
   * will begin recording configuration changes for the resource types you specify. You must have
   * created a delivery channel to successfully start the customer managed configuration recorder.
   * You can use the PutDeliveryChannel operation to create a delivery channel.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.StartConfigurationRecorderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startConfigurationRecorder(
    request: AwsConfig.StartConfigurationRecorderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.StartConfigurationRecorderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartConfigurationRecorder"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartConfigurationRecorderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.StartConfigurationRecorderError,
      },
      options,
    );
  }

  /**
   * Start Remediation Execution
   *
   * @remarks
   * Runs an on-demand remediation for the specified Config rules against the last known remediation
   * configuration. It runs an execution against the current state of your resources. Remediation
   * execution is asynchronous. You can specify up to 100 resource keys per request. An existing
   * StartRemediationExecution call for the specified resource keys must complete before you can
   * call the API again.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.StartRemediationExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startRemediationExecution(
    request: AwsConfig.StartRemediationExecutionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.StartRemediationExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartRemediationExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartRemediationExecutionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.StartRemediationExecutionError,
      },
      options,
    );
  }

  /**
   * Start Resource Evaluation
   *
   * @remarks
   * Runs an on-demand evaluation for the specified resource to determine whether the resource
   * details will comply with configured Config rules. You can also use it for evaluation purposes.
   * Config recommends using an evaluation context. It runs an execution against the resource
   * details with all of the Config rules in your account that match with the specified proactive
   * mode and resource type. Ensure you have the cloudformation:DescribeType role setup to validate
   * the resource type schema. You can find the Resource type schema in "Amazon Web Services public
   * extensions" within the CloudFormation registry or with the following CLI commmand: aws
   * cloudformation describe-type --type-name "AWS::S3::Bucket" --type RESOURCE. For more
   * information, see Managing extensions through the CloudFormation registry and Amazon Web
   * Services resource and property types reference in the CloudFormation User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.StartResourceEvaluationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startResourceEvaluation(
    request: AwsConfig.StartResourceEvaluationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.StartResourceEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartResourceEvaluation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartResourceEvaluationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.StartResourceEvaluationError,
      },
      options,
    );
  }

  /**
   * Stop Configuration Recorder
   *
   * @remarks
   * Stops the customer managed configuration recorder. The customer managed configuration recorder
   * will stop recording configuration changes for the resource types you have specified.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.StopConfigurationRecorderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopConfigurationRecorder(
    request: AwsConfig.StopConfigurationRecorderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.StopConfigurationRecorderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopConfigurationRecorder"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopConfigurationRecorderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.StopConfigurationRecorderError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associates the specified tags to a resource with the specified ResourceArn. If existing tags on
   * a resource are not specified in the request parameters, they are not changed. If existing tags
   * are specified, however, then their values will be updated. When a resource is deleted, the tags
   * associated with that resource are deleted as well.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: AwsConfig.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Deletes specified tags from a resource.
   *
   * @returns Success
   *
   * @throws {@link AwsConfig.UntagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: AwsConfig.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsConfig.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsConfig.UntagResourceError,
      },
      options,
    );
  }
}

export namespace AwsConfig {
  export type BatchGetAggregateResourceConfigRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class BatchGetAggregateResourceConfigError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetAggregateResourceConfigError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type BatchGetResourceConfigRequestParams = {
    xAmzTarget: XAmzTargetBatchGetResourceConfig;
  };

  export class BatchGetResourceConfigError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetResourceConfigError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAggregationAuthorizationRequestParams = {
    xAmzTarget: XAmzTargetDeleteAggregationAuthorization;
  };

  export class DeleteAggregationAuthorizationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAggregationAuthorizationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteConfigRuleRequestParams = {
    xAmzTarget: XAmzTargetDeleteConfigRule;
  };

  export class DeleteConfigRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConfigRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteConfigurationAggregatorRequestParams = {
    xAmzTarget: XAmzTargetDeleteConfigurationAggregator;
  };

  export class DeleteConfigurationAggregatorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConfigurationAggregatorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteConfigurationRecorderRequestParams = {
    xAmzTarget: XAmzTargetDeleteConfigurationRecorder;
  };

  export class DeleteConfigurationRecorderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConfigurationRecorderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteConformancePackRequestParams = {
    xAmzTarget: XAmzTargetDeleteConformancePack;
  };

  export class DeleteConformancePackError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConformancePackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDeliveryChannelRequestParams = {
    xAmzTarget: XAmzTargetDeleteDeliveryChannel;
  };

  export class DeleteDeliveryChannelError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDeliveryChannelError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEvaluationResultsRequestParams = {
    xAmzTarget: XAmzTargetDeleteEvaluationResults;
  };

  export class DeleteEvaluationResultsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEvaluationResultsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteOrganizationConfigRuleRequestParams = {
    xAmzTarget: XAmzTargetDeleteOrganizationConfigRule;
  };

  export class DeleteOrganizationConfigRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOrganizationConfigRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteOrganizationConformancePackRequestParams = {
    xAmzTarget: XAmzTargetDeleteOrganizationConformancePack;
  };

  export class DeleteOrganizationConformancePackError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOrganizationConformancePackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeletePendingAggregationRequestRequestParams = {
    xAmzTarget: XAmzTargetDeletePendingAggregationRequest;
  };

  export class DeletePendingAggregationRequestError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeletePendingAggregationRequestError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRemediationConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDeleteRemediationConfiguration;
  };

  export class DeleteRemediationConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRemediationConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRemediationExceptionsRequestParams = {
    xAmzTarget: XAmzTargetDeleteRemediationExceptions;
  };

  export class DeleteRemediationExceptionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRemediationExceptionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteResourceConfigRequestParams = {
    xAmzTarget: XAmzTargetDeleteResourceConfig;
  };

  export class DeleteResourceConfigError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourceConfigError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRetentionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDeleteRetentionConfiguration;
  };

  export class DeleteRetentionConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRetentionConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteStoredQueryRequestParams = {
    xAmzTarget: XAmzTargetDeleteStoredQuery;
  };

  export class DeleteStoredQueryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStoredQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeliverConfigSnapshotRequestParams = {
    xAmzTarget: XAmzTargetDeliverConfigSnapshot;
  };

  export class DeliverConfigSnapshotError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeliverConfigSnapshotError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAggregateComplianceByConfigRulesRequestParams = {
    xAmzTarget: XAmzTargetDescribeAggregateComplianceByConfigRules;
  };

  export class DescribeAggregateComplianceByConfigRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAggregateComplianceByConfigRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAggregateComplianceByConformancePacksRequestParams = {
    xAmzTarget: XAmzTargetDescribeAggregateComplianceByConformancePacks;
  };

  export class DescribeAggregateComplianceByConformancePacksError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAggregateComplianceByConformancePacksError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAggregationAuthorizationsRequestParams = {
    xAmzTarget: XAmzTargetDescribeAggregationAuthorizations;
  };

  export class DescribeAggregationAuthorizationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAggregationAuthorizationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeComplianceByConfigRuleRequestParams = {
    xAmzTarget: XAmzTargetDescribeComplianceByConfigRule;
  };

  export class DescribeComplianceByConfigRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeComplianceByConfigRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeComplianceByResourceRequestParams = {
    xAmzTarget: XAmzTargetDescribeComplianceByResource;
  };

  export class DescribeComplianceByResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeComplianceByResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConfigRuleEvaluationStatusRequestParams = {
    xAmzTarget: XAmzTargetDescribeConfigRuleEvaluationStatus;
  };

  export class DescribeConfigRuleEvaluationStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConfigRuleEvaluationStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConfigRulesRequestParams = {
    xAmzTarget: XAmzTargetDescribeConfigRules;
  };

  export class DescribeConfigRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConfigRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConfigurationAggregatorSourcesStatusRequestParams = {
    xAmzTarget: XAmzTargetDescribeConfigurationAggregatorSourcesStatus;
  };

  export class DescribeConfigurationAggregatorSourcesStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConfigurationAggregatorSourcesStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConfigurationAggregatorsRequestParams = {
    xAmzTarget: XAmzTargetDescribeConfigurationAggregators;
  };

  export class DescribeConfigurationAggregatorsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConfigurationAggregatorsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConfigurationRecorderStatusRequestParams = {
    xAmzTarget: XAmzTargetDescribeConfigurationRecorderStatus;
  };

  export class DescribeConfigurationRecorderStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConfigurationRecorderStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConfigurationRecordersRequestParams = {
    xAmzTarget: XAmzTargetDescribeConfigurationRecorders;
  };

  export class DescribeConfigurationRecordersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConfigurationRecordersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConformancePackComplianceRequestParams = {
    xAmzTarget: XAmzTargetDescribeConformancePackCompliance;
  };

  export class DescribeConformancePackComplianceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConformancePackComplianceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConformancePackStatusRequestParams = {
    xAmzTarget: XAmzTargetDescribeConformancePackStatus;
  };

  export class DescribeConformancePackStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConformancePackStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConformancePacksRequestParams = {
    xAmzTarget: XAmzTargetDescribeConformancePacks;
  };

  export class DescribeConformancePacksError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConformancePacksError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDeliveryChannelStatusRequestParams = {
    xAmzTarget: XAmzTargetDescribeDeliveryChannelStatus;
  };

  export class DescribeDeliveryChannelStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDeliveryChannelStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDeliveryChannelsRequestParams = {
    xAmzTarget: XAmzTargetDescribeDeliveryChannels;
  };

  export class DescribeDeliveryChannelsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDeliveryChannelsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeOrganizationConfigRuleStatusesRequestParams = {
    xAmzTarget: XAmzTargetDescribeOrganizationConfigRuleStatuses;
  };

  export class DescribeOrganizationConfigRuleStatusesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOrganizationConfigRuleStatusesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeOrganizationConfigRulesRequestParams = {
    xAmzTarget: XAmzTargetDescribeOrganizationConfigRules;
  };

  export class DescribeOrganizationConfigRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOrganizationConfigRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeOrganizationConformancePackStatusesRequestParams = {
    xAmzTarget: XAmzTargetDescribeOrganizationConformancePackStatuses;
  };

  export class DescribeOrganizationConformancePackStatusesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOrganizationConformancePackStatusesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeOrganizationConformancePacksRequestParams = {
    xAmzTarget: XAmzTargetDescribeOrganizationConformancePacks;
  };

  export class DescribeOrganizationConformancePacksError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOrganizationConformancePacksError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribePendingAggregationRequestsRequestParams = {
    xAmzTarget: XAmzTargetDescribePendingAggregationRequests;
  };

  export class DescribePendingAggregationRequestsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribePendingAggregationRequestsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRemediationConfigurationsRequestParams = {
    xAmzTarget: XAmzTargetDescribeRemediationConfigurations;
  };

  export type DescribeRemediationExceptionsRequestParams = {
    xAmzTarget: XAmzTargetDescribeRemediationExceptions;
  };

  export class DescribeRemediationExceptionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRemediationExceptionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRemediationExecutionStatusRequestParams = {
    xAmzTarget: XAmzTargetDescribeRemediationExecutionStatus;
  };

  export class DescribeRemediationExecutionStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRemediationExecutionStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRetentionConfigurationsRequestParams = {
    xAmzTarget: XAmzTargetDescribeRetentionConfigurations;
  };

  export class DescribeRetentionConfigurationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRetentionConfigurationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAggregateComplianceDetailsByConfigRuleRequestParams = {
    xAmzTarget: XAmzTargetGetAggregateComplianceDetailsByConfigRule;
  };

  export class GetAggregateComplianceDetailsByConfigRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAggregateComplianceDetailsByConfigRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAggregateConfigRuleComplianceSummaryRequestParams = {
    xAmzTarget: XAmzTargetGetAggregateConfigRuleComplianceSummary;
  };

  export class GetAggregateConfigRuleComplianceSummaryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAggregateConfigRuleComplianceSummaryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAggregateConformancePackComplianceSummaryRequestParams = {
    xAmzTarget: XAmzTargetGetAggregateConformancePackComplianceSummary;
  };

  export class GetAggregateConformancePackComplianceSummaryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAggregateConformancePackComplianceSummaryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAggregateDiscoveredResourceCountsRequestParams = {
    xAmzTarget: XAmzTargetGetAggregateDiscoveredResourceCounts;
  };

  export class GetAggregateDiscoveredResourceCountsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAggregateDiscoveredResourceCountsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAggregateResourceConfigRequestParams = {
    xAmzTarget: XAmzTargetGetAggregateResourceConfig;
  };

  export class GetAggregateResourceConfigError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAggregateResourceConfigError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetComplianceDetailsByConfigRuleRequestParams = {
    xAmzTarget: XAmzTargetGetComplianceDetailsByConfigRule;
  };

  export class GetComplianceDetailsByConfigRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetComplianceDetailsByConfigRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetComplianceDetailsByResourceRequestParams = {
    xAmzTarget: XAmzTargetGetComplianceDetailsByResource;
  };

  export class GetComplianceDetailsByResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetComplianceDetailsByResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetComplianceSummaryByConfigRuleRequest = {
    xAmzTarget: XAmzTargetGetComplianceSummaryByConfigRule;
  };

  export type GetComplianceSummaryByResourceTypeRequestParams = {
    xAmzTarget: XAmzTargetGetComplianceSummaryByResourceType;
  };

  export class GetComplianceSummaryByResourceTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetComplianceSummaryByResourceTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetConformancePackComplianceDetailsRequestParams = {
    xAmzTarget: XAmzTargetGetConformancePackComplianceDetails;
  };

  export class GetConformancePackComplianceDetailsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetConformancePackComplianceDetailsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetConformancePackComplianceSummaryRequestParams = {
    xAmzTarget: XAmzTargetGetConformancePackComplianceSummary;
  };

  export class GetConformancePackComplianceSummaryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetConformancePackComplianceSummaryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetCustomRulePolicyRequestParams = {
    xAmzTarget: XAmzTargetGetCustomRulePolicy;
  };

  export class GetCustomRulePolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomRulePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDiscoveredResourceCountsRequestParams = {
    xAmzTarget: XAmzTargetGetDiscoveredResourceCounts;
  };

  export class GetDiscoveredResourceCountsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDiscoveredResourceCountsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetOrganizationConfigRuleDetailedStatusRequestParams = {
    xAmzTarget: XAmzTargetGetOrganizationConfigRuleDetailedStatus;
  };

  export class GetOrganizationConfigRuleDetailedStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetOrganizationConfigRuleDetailedStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetOrganizationConformancePackDetailedStatusRequestParams = {
    xAmzTarget: XAmzTargetGetOrganizationConformancePackDetailedStatus;
  };

  export class GetOrganizationConformancePackDetailedStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetOrganizationConformancePackDetailedStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetOrganizationCustomRulePolicyRequestParams = {
    xAmzTarget: XAmzTargetGetOrganizationCustomRulePolicy;
  };

  export class GetOrganizationCustomRulePolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetOrganizationCustomRulePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetResourceConfigHistoryRequestParams = {
    xAmzTarget: XAmzTargetGetResourceConfigHistory;
  };

  export class GetResourceConfigHistoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceConfigHistoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetResourceEvaluationSummaryRequestParams = {
    xAmzTarget: XAmzTargetGetResourceEvaluationSummary;
  };

  export class GetResourceEvaluationSummaryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceEvaluationSummaryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetStoredQueryRequestParams = {
    xAmzTarget: XAmzTargetGetStoredQuery;
  };

  export class GetStoredQueryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetStoredQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAggregateDiscoveredResourcesRequestParams = {
    xAmzTarget: XAmzTargetListAggregateDiscoveredResources;
  };

  export class ListAggregateDiscoveredResourcesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAggregateDiscoveredResourcesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListConformancePackComplianceScoresRequestParams = {
    xAmzTarget: XAmzTargetListConformancePackComplianceScores;
  };

  export class ListConformancePackComplianceScoresError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListConformancePackComplianceScoresError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDiscoveredResourcesRequestParams = {
    xAmzTarget: XAmzTargetListDiscoveredResources;
  };

  export class ListDiscoveredResourcesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListDiscoveredResourcesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListResourceEvaluationsRequestParams = {
    xAmzTarget: XAmzTargetListResourceEvaluations;
  };

  export class ListResourceEvaluationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListResourceEvaluationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListStoredQueriesRequestParams = {
    xAmzTarget: XAmzTargetListStoredQueries;
  };

  export class ListStoredQueriesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListStoredQueriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutAggregationAuthorizationRequestParams = {
    xAmzTarget: XAmzTargetPutAggregationAuthorization;
  };

  export class PutAggregationAuthorizationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutAggregationAuthorizationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutConfigRuleRequestParams = {
    xAmzTarget: XAmzTargetPutConfigRule;
  };

  export class PutConfigRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutConfigRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutConfigurationAggregatorRequestParams = {
    xAmzTarget: XAmzTargetPutConfigurationAggregator;
  };

  export class PutConfigurationAggregatorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutConfigurationAggregatorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutConfigurationRecorderRequestParams = {
    xAmzTarget: XAmzTargetPutConfigurationRecorder;
  };

  export class PutConfigurationRecorderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutConfigurationRecorderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutConformancePackRequestParams = {
    xAmzTarget: XAmzTargetPutConformancePack;
  };

  export class PutConformancePackError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutConformancePackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutDeliveryChannelRequestParams = {
    xAmzTarget: XAmzTargetPutDeliveryChannel;
  };

  export class PutDeliveryChannelError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutDeliveryChannelError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutEvaluationsRequestParams = {
    xAmzTarget: XAmzTargetPutEvaluations;
  };

  export class PutEvaluationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutEvaluationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutExternalEvaluationRequestParams = {
    xAmzTarget: XAmzTargetPutExternalEvaluation;
  };

  export class PutExternalEvaluationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutExternalEvaluationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutOrganizationConfigRuleRequestParams = {
    xAmzTarget: XAmzTargetPutOrganizationConfigRule;
  };

  export class PutOrganizationConfigRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutOrganizationConfigRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutOrganizationConformancePackRequestParams = {
    xAmzTarget: XAmzTargetPutOrganizationConformancePack;
  };

  export class PutOrganizationConformancePackError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutOrganizationConformancePackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutRemediationConfigurationsRequestParams = {
    xAmzTarget: XAmzTargetPutRemediationConfigurations;
  };

  export class PutRemediationConfigurationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRemediationConfigurationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutRemediationExceptionsRequestParams = {
    xAmzTarget: XAmzTargetPutRemediationExceptions;
  };

  export class PutRemediationExceptionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRemediationExceptionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutResourceConfigRequestParams = {
    xAmzTarget: XAmzTargetPutResourceConfig;
  };

  export class PutResourceConfigError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutResourceConfigError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutRetentionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetPutRetentionConfiguration;
  };

  export class PutRetentionConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRetentionConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutStoredQueryRequestParams = {
    xAmzTarget: XAmzTargetPutStoredQuery;
  };

  export class PutStoredQueryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutStoredQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SelectAggregateResourceConfigRequestParams = {
    xAmzTarget: XAmzTargetSelectAggregateResourceConfig;
  };

  export class SelectAggregateResourceConfigError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SelectAggregateResourceConfigError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SelectResourceConfigRequestParams = {
    xAmzTarget: XAmzTargetSelectResourceConfig;
  };

  export class SelectResourceConfigError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SelectResourceConfigError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartConfigRulesEvaluationRequestParams = {
    xAmzTarget: XAmzTargetStartConfigRulesEvaluation;
  };

  export class StartConfigRulesEvaluationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartConfigRulesEvaluationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartConfigurationRecorderRequestParams = {
    xAmzTarget: XAmzTargetStartConfigurationRecorder;
  };

  export class StartConfigurationRecorderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartConfigurationRecorderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartRemediationExecutionRequestParams = {
    xAmzTarget: XAmzTargetStartRemediationExecution;
  };

  export class StartRemediationExecutionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartRemediationExecutionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartResourceEvaluationRequestParams = {
    xAmzTarget: XAmzTargetStartResourceEvaluation;
  };

  export class StartResourceEvaluationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartResourceEvaluationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopConfigurationRecorderRequestParams = {
    xAmzTarget: XAmzTargetStopConfigurationRecorder;
  };

  export class StopConfigurationRecorderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopConfigurationRecorderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
