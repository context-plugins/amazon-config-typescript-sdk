<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsConfig — operations

Accessor: `client.awsConfig` · Source: `src/resources/aws-config.ts` · 92 operations · Request and error types: namespace `AwsConfig`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-config`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetAggregateResourceConfig

- **Signature**: `batchGetAggregateResourceConfig(request: AwsConfig.BatchGetAggregateResourceConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.BatchGetAggregateResourceConfigError>`
- **Wire**: `POST /#BatchGetAggregateResourceConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.BatchGetAggregateResourceConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.BatchGetAggregateResourceConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### batchGetResourceConfig

- **Signature**: `batchGetResourceConfig(request: AwsConfig.BatchGetResourceConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.BatchGetResourceConfigError>`
- **Wire**: `POST /#BatchGetResourceConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.BatchGetResourceConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.BatchGetResourceConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchGetResourceConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchGetResourceConfig` | `xAmzTargetBatchGetResourceConfigSchema` | `src/models/xamz-target-batch-get-resource-config.ts` |

### deleteAggregationAuthorization

- **Signature**: `deleteAggregationAuthorization(request: AwsConfig.DeleteAggregationAuthorizationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteAggregationAuthorizationError>`
- **Wire**: `POST /#DeleteAggregationAuthorization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteAggregationAuthorizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteAggregationAuthorizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAggregationAuthorization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAggregationAuthorization` | `xAmzTargetDeleteAggregationAuthorizationSchema` | `src/models/xamz-target-delete-aggregation-authorization.ts` |

### deleteConfigRule

- **Signature**: `deleteConfigRule(request: AwsConfig.DeleteConfigRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteConfigRuleError>`
- **Wire**: `POST /#DeleteConfigRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteConfigRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteConfigRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteConfigRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteConfigRule` | `xAmzTargetDeleteConfigRuleSchema` | `src/models/xamz-target-delete-config-rule.ts` |

### deleteConfigurationAggregator

- **Signature**: `deleteConfigurationAggregator(request: AwsConfig.DeleteConfigurationAggregatorRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteConfigurationAggregatorError>`
- **Wire**: `POST /#DeleteConfigurationAggregator`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteConfigurationAggregatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteConfigurationAggregatorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteConfigurationAggregator` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteConfigurationAggregator` | `xAmzTargetDeleteConfigurationAggregatorSchema` | `src/models/xamz-target-delete-configuration-aggregator.ts` |

### deleteConfigurationRecorder

- **Signature**: `deleteConfigurationRecorder(request: AwsConfig.DeleteConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteConfigurationRecorderError>`
- **Wire**: `POST /#DeleteConfigurationRecorder`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteConfigurationRecorderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteConfigurationRecorderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteConfigurationRecorder` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteConfigurationRecorder` | `xAmzTargetDeleteConfigurationRecorderSchema` | `src/models/xamz-target-delete-configuration-recorder.ts` |

### deleteConformancePack

- **Signature**: `deleteConformancePack(request: AwsConfig.DeleteConformancePackRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteConformancePackError>`
- **Wire**: `POST /#DeleteConformancePack`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteConformancePackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteConformancePackRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteConformancePack` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteConformancePack` | `xAmzTargetDeleteConformancePackSchema` | `src/models/xamz-target-delete-conformance-pack.ts` |

### deleteDeliveryChannel

- **Signature**: `deleteDeliveryChannel(request: AwsConfig.DeleteDeliveryChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteDeliveryChannelError>`
- **Wire**: `POST /#DeleteDeliveryChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteDeliveryChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteDeliveryChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDeliveryChannel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDeliveryChannel` | `xAmzTargetDeleteDeliveryChannelSchema` | `src/models/xamz-target-delete-delivery-channel.ts` |

### deleteEvaluationResults

- **Signature**: `deleteEvaluationResults(request: AwsConfig.DeleteEvaluationResultsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteEvaluationResultsError>`
- **Wire**: `POST /#DeleteEvaluationResults`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteEvaluationResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteEvaluationResultsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEvaluationResults` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEvaluationResults` | `xAmzTargetDeleteEvaluationResultsSchema` | `src/models/xamz-target-delete-evaluation-results.ts` |

### deleteOrganizationConfigRule

- **Signature**: `deleteOrganizationConfigRule(request: AwsConfig.DeleteOrganizationConfigRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteOrganizationConfigRuleError>`
- **Wire**: `POST /#DeleteOrganizationConfigRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteOrganizationConfigRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteOrganizationConfigRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteOrganizationConfigRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteOrganizationConfigRule` | `xAmzTargetDeleteOrganizationConfigRuleSchema` | `src/models/xamz-target-delete-organization-config-rule.ts` |

### deleteOrganizationConformancePack

- **Signature**: `deleteOrganizationConformancePack(request: AwsConfig.DeleteOrganizationConformancePackRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteOrganizationConformancePackError>`
- **Wire**: `POST /#DeleteOrganizationConformancePack`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteOrganizationConformancePackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteOrganizationConformancePackRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteOrganizationConformancePack` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteOrganizationConformancePack` | `xAmzTargetDeleteOrganizationConformancePackSchema` | `src/models/xamz-target-delete-organization-conformance-pack.ts` |

### deletePendingAggregationRequest

- **Signature**: `deletePendingAggregationRequest(request: AwsConfig.DeletePendingAggregationRequestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeletePendingAggregationRequestError>`
- **Wire**: `POST /#DeletePendingAggregationRequest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeletePendingAggregationRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeletePendingAggregationRequestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeletePendingAggregationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeletePendingAggregationRequest` | `xAmzTargetDeletePendingAggregationRequestSchema` | `src/models/xamz-target-delete-pending-aggregation-request.ts` |

### deleteRemediationConfiguration

- **Signature**: `deleteRemediationConfiguration(request: AwsConfig.DeleteRemediationConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteRemediationConfigurationError>`
- **Wire**: `POST /#DeleteRemediationConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteRemediationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteRemediationConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRemediationConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRemediationConfiguration` | `xAmzTargetDeleteRemediationConfigurationSchema` | `src/models/xamz-target-delete-remediation-configuration.ts` |

### deleteRemediationExceptions

- **Signature**: `deleteRemediationExceptions(request: AwsConfig.DeleteRemediationExceptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteRemediationExceptionsError>`
- **Wire**: `POST /#DeleteRemediationExceptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteRemediationExceptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteRemediationExceptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRemediationExceptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRemediationExceptions` | `xAmzTargetDeleteRemediationExceptionsSchema` | `src/models/xamz-target-delete-remediation-exceptions.ts` |

### deleteResourceConfig

- **Signature**: `deleteResourceConfig(request: AwsConfig.DeleteResourceConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteResourceConfigError>`
- **Wire**: `POST /#DeleteResourceConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteResourceConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteResourceConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteResourceConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteResourceConfig` | `xAmzTargetDeleteResourceConfigSchema` | `src/models/xamz-target-delete-resource-config.ts` |

### deleteRetentionConfiguration

- **Signature**: `deleteRetentionConfiguration(request: AwsConfig.DeleteRetentionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteRetentionConfigurationError>`
- **Wire**: `POST /#DeleteRetentionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteRetentionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteRetentionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRetentionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRetentionConfiguration` | `xAmzTargetDeleteRetentionConfigurationSchema` | `src/models/xamz-target-delete-retention-configuration.ts` |

### deleteStoredQuery

- **Signature**: `deleteStoredQuery(request: AwsConfig.DeleteStoredQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeleteStoredQueryError>`
- **Wire**: `POST /#DeleteStoredQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeleteStoredQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeleteStoredQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteStoredQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteStoredQuery` | `xAmzTargetDeleteStoredQuerySchema` | `src/models/xamz-target-delete-stored-query.ts` |

### deliverConfigSnapshot

- **Signature**: `deliverConfigSnapshot(request: AwsConfig.DeliverConfigSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DeliverConfigSnapshotError>`
- **Wire**: `POST /#DeliverConfigSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DeliverConfigSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DeliverConfigSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeliverConfigSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeliverConfigSnapshot` | `xAmzTargetDeliverConfigSnapshotSchema` | `src/models/xamz-target-deliver-config-snapshot.ts` |

### describeAggregateComplianceByConfigRules

- **Signature**: `describeAggregateComplianceByConfigRules(request: AwsConfig.DescribeAggregateComplianceByConfigRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeAggregateComplianceByConfigRulesError>`
- **Wire**: `POST /#DescribeAggregateComplianceByConfigRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeAggregateComplianceByConfigRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeAggregateComplianceByConfigRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAggregateComplianceByConfigRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAggregateComplianceByConfigRules` | `xAmzTargetDescribeAggregateComplianceByConfigRulesSchema` | `src/models/xamz-target-describe-aggregate-compliance-by-config-rules.ts` |

### describeAggregateComplianceByConformancePacks

- **Signature**: `describeAggregateComplianceByConformancePacks(request: AwsConfig.DescribeAggregateComplianceByConformancePacksRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeAggregateComplianceByConformancePacksError>`
- **Wire**: `POST /#DescribeAggregateComplianceByConformancePacks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeAggregateComplianceByConformancePacksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeAggregateComplianceByConformancePacksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAggregateComplianceByConformancePacks` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAggregateComplianceByConformancePacks` | `xAmzTargetDescribeAggregateComplianceByConformancePacksSchema` | `src/models/xamz-target-describe-aggregate-compliance-by-conformance-packs.ts` |

### describeAggregationAuthorizations

- **Signature**: `describeAggregationAuthorizations(request: AwsConfig.DescribeAggregationAuthorizationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeAggregationAuthorizationsError>`
- **Wire**: `POST /#DescribeAggregationAuthorizations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeAggregationAuthorizationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeAggregationAuthorizationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAggregationAuthorizations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAggregationAuthorizations` | `xAmzTargetDescribeAggregationAuthorizationsSchema` | `src/models/xamz-target-describe-aggregation-authorizations.ts` |

### describeComplianceByConfigRule

- **Signature**: `describeComplianceByConfigRule(request: AwsConfig.DescribeComplianceByConfigRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeComplianceByConfigRuleError>`
- **Wire**: `POST /#DescribeComplianceByConfigRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeComplianceByConfigRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeComplianceByConfigRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeComplianceByConfigRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeComplianceByConfigRule` | `xAmzTargetDescribeComplianceByConfigRuleSchema` | `src/models/xamz-target-describe-compliance-by-config-rule.ts` |

### describeComplianceByResource

- **Signature**: `describeComplianceByResource(request: AwsConfig.DescribeComplianceByResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeComplianceByResourceError>`
- **Wire**: `POST /#DescribeComplianceByResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeComplianceByResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeComplianceByResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeComplianceByResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeComplianceByResource` | `xAmzTargetDescribeComplianceByResourceSchema` | `src/models/xamz-target-describe-compliance-by-resource.ts` |

### describeConfigRuleEvaluationStatus

- **Signature**: `describeConfigRuleEvaluationStatus(request: AwsConfig.DescribeConfigRuleEvaluationStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeConfigRuleEvaluationStatusError>`
- **Wire**: `POST /#DescribeConfigRuleEvaluationStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeConfigRuleEvaluationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeConfigRuleEvaluationStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConfigRuleEvaluationStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConfigRuleEvaluationStatus` | `xAmzTargetDescribeConfigRuleEvaluationStatusSchema` | `src/models/xamz-target-describe-config-rule-evaluation-status.ts` |

### describeConfigRules

- **Signature**: `describeConfigRules(request: AwsConfig.DescribeConfigRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeConfigRulesError>`
- **Wire**: `POST /#DescribeConfigRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeConfigRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeConfigRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConfigRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConfigRules` | `xAmzTargetDescribeConfigRulesSchema` | `src/models/xamz-target-describe-config-rules.ts` |

### describeConfigurationAggregatorSourcesStatus

- **Signature**: `describeConfigurationAggregatorSourcesStatus(request: AwsConfig.DescribeConfigurationAggregatorSourcesStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeConfigurationAggregatorSourcesStatusError>`
- **Wire**: `POST /#DescribeConfigurationAggregatorSourcesStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeConfigurationAggregatorSourcesStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeConfigurationAggregatorSourcesStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConfigurationAggregatorSourcesStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConfigurationAggregatorSourcesStatus` | `xAmzTargetDescribeConfigurationAggregatorSourcesStatusSchema` | `src/models/xamz-target-describe-configuration-aggregator-sources-status.ts` |

### describeConfigurationAggregators

- **Signature**: `describeConfigurationAggregators(request: AwsConfig.DescribeConfigurationAggregatorsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeConfigurationAggregatorsError>`
- **Wire**: `POST /#DescribeConfigurationAggregators`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeConfigurationAggregatorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeConfigurationAggregatorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConfigurationAggregators` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConfigurationAggregators` | `xAmzTargetDescribeConfigurationAggregatorsSchema` | `src/models/xamz-target-describe-configuration-aggregators.ts` |

### describeConfigurationRecorderStatus

- **Signature**: `describeConfigurationRecorderStatus(request: AwsConfig.DescribeConfigurationRecorderStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeConfigurationRecorderStatusError>`
- **Wire**: `POST /#DescribeConfigurationRecorderStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeConfigurationRecorderStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeConfigurationRecorderStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConfigurationRecorderStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConfigurationRecorderStatus` | `xAmzTargetDescribeConfigurationRecorderStatusSchema` | `src/models/xamz-target-describe-configuration-recorder-status.ts` |

### describeConfigurationRecorders

- **Signature**: `describeConfigurationRecorders(request: AwsConfig.DescribeConfigurationRecordersRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeConfigurationRecordersError>`
- **Wire**: `POST /#DescribeConfigurationRecorders`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeConfigurationRecordersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeConfigurationRecordersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConfigurationRecorders` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConfigurationRecorders` | `xAmzTargetDescribeConfigurationRecordersSchema` | `src/models/xamz-target-describe-configuration-recorders.ts` |

### describeConformancePackCompliance

- **Signature**: `describeConformancePackCompliance(request: AwsConfig.DescribeConformancePackComplianceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeConformancePackComplianceError>`
- **Wire**: `POST /#DescribeConformancePackCompliance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeConformancePackComplianceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeConformancePackComplianceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConformancePackCompliance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConformancePackCompliance` | `xAmzTargetDescribeConformancePackComplianceSchema` | `src/models/xamz-target-describe-conformance-pack-compliance.ts` |

### describeConformancePackStatus

- **Signature**: `describeConformancePackStatus(request: AwsConfig.DescribeConformancePackStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeConformancePackStatusError>`
- **Wire**: `POST /#DescribeConformancePackStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeConformancePackStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeConformancePackStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConformancePackStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConformancePackStatus` | `xAmzTargetDescribeConformancePackStatusSchema` | `src/models/xamz-target-describe-conformance-pack-status.ts` |

### describeConformancePacks

- **Signature**: `describeConformancePacks(request: AwsConfig.DescribeConformancePacksRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeConformancePacksError>`
- **Wire**: `POST /#DescribeConformancePacks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeConformancePacksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeConformancePacksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConformancePacks` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConformancePacks` | `xAmzTargetDescribeConformancePacksSchema` | `src/models/xamz-target-describe-conformance-packs.ts` |

### describeDeliveryChannelStatus

- **Signature**: `describeDeliveryChannelStatus(request: AwsConfig.DescribeDeliveryChannelStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeDeliveryChannelStatusError>`
- **Wire**: `POST /#DescribeDeliveryChannelStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeDeliveryChannelStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeDeliveryChannelStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDeliveryChannelStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDeliveryChannelStatus` | `xAmzTargetDescribeDeliveryChannelStatusSchema` | `src/models/xamz-target-describe-delivery-channel-status.ts` |

### describeDeliveryChannels

- **Signature**: `describeDeliveryChannels(request: AwsConfig.DescribeDeliveryChannelsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeDeliveryChannelsError>`
- **Wire**: `POST /#DescribeDeliveryChannels`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeDeliveryChannelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeDeliveryChannelsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDeliveryChannels` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDeliveryChannels` | `xAmzTargetDescribeDeliveryChannelsSchema` | `src/models/xamz-target-describe-delivery-channels.ts` |

### describeOrganizationConfigRuleStatuses

- **Signature**: `describeOrganizationConfigRuleStatuses(request: AwsConfig.DescribeOrganizationConfigRuleStatusesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeOrganizationConfigRuleStatusesError>`
- **Wire**: `POST /#DescribeOrganizationConfigRuleStatuses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeOrganizationConfigRuleStatusesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeOrganizationConfigRuleStatusesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeOrganizationConfigRuleStatuses` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeOrganizationConfigRuleStatuses` | `xAmzTargetDescribeOrganizationConfigRuleStatusesSchema` | `src/models/xamz-target-describe-organization-config-rule-statuses.ts` |

### describeOrganizationConfigRules

- **Signature**: `describeOrganizationConfigRules(request: AwsConfig.DescribeOrganizationConfigRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeOrganizationConfigRulesError>`
- **Wire**: `POST /#DescribeOrganizationConfigRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeOrganizationConfigRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeOrganizationConfigRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeOrganizationConfigRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeOrganizationConfigRules` | `xAmzTargetDescribeOrganizationConfigRulesSchema` | `src/models/xamz-target-describe-organization-config-rules.ts` |

### describeOrganizationConformancePackStatuses

- **Signature**: `describeOrganizationConformancePackStatuses(request: AwsConfig.DescribeOrganizationConformancePackStatusesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeOrganizationConformancePackStatusesError>`
- **Wire**: `POST /#DescribeOrganizationConformancePackStatuses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeOrganizationConformancePackStatusesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeOrganizationConformancePackStatusesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeOrganizationConformancePackStatuses` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeOrganizationConformancePackStatuses` | `xAmzTargetDescribeOrganizationConformancePackStatusesSchema` | `src/models/xamz-target-describe-organization-conformance-pack-statuses.ts` |

### describeOrganizationConformancePacks

- **Signature**: `describeOrganizationConformancePacks(request: AwsConfig.DescribeOrganizationConformancePacksRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeOrganizationConformancePacksError>`
- **Wire**: `POST /#DescribeOrganizationConformancePacks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeOrganizationConformancePacksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeOrganizationConformancePacksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeOrganizationConformancePacks` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeOrganizationConformancePacks` | `xAmzTargetDescribeOrganizationConformancePacksSchema` | `src/models/xamz-target-describe-organization-conformance-packs.ts` |

### describePendingAggregationRequests

- **Signature**: `describePendingAggregationRequests(request: AwsConfig.DescribePendingAggregationRequestsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribePendingAggregationRequestsError>`
- **Wire**: `POST /#DescribePendingAggregationRequests`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribePendingAggregationRequestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribePendingAggregationRequestsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePendingAggregationRequests` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePendingAggregationRequests` | `xAmzTargetDescribePendingAggregationRequestsSchema` | `src/models/xamz-target-describe-pending-aggregation-requests.ts` |

### describeRemediationConfigurations

- **Signature**: `describeRemediationConfigurations(request: AwsConfig.DescribeRemediationConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeRemediationConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsConfig.DescribeRemediationConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRemediationConfigurations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRemediationConfigurations` | `xAmzTargetDescribeRemediationConfigurationsSchema` | `src/models/xamz-target-describe-remediation-configurations.ts` |

### describeRemediationExceptions

- **Signature**: `describeRemediationExceptions(request: AwsConfig.DescribeRemediationExceptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeRemediationExceptionsError>`
- **Wire**: `POST /#DescribeRemediationExceptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeRemediationExceptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeRemediationExceptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRemediationExceptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRemediationExceptions` | `xAmzTargetDescribeRemediationExceptionsSchema` | `src/models/xamz-target-describe-remediation-exceptions.ts` |

### describeRemediationExecutionStatus

- **Signature**: `describeRemediationExecutionStatus(request: AwsConfig.DescribeRemediationExecutionStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeRemediationExecutionStatusError>`
- **Wire**: `POST /#DescribeRemediationExecutionStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeRemediationExecutionStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeRemediationExecutionStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRemediationExecutionStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRemediationExecutionStatus` | `xAmzTargetDescribeRemediationExecutionStatusSchema` | `src/models/xamz-target-describe-remediation-execution-status.ts` |

### describeRetentionConfigurations

- **Signature**: `describeRetentionConfigurations(request: AwsConfig.DescribeRetentionConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.DescribeRetentionConfigurationsError>`
- **Wire**: `POST /#DescribeRetentionConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.DescribeRetentionConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.DescribeRetentionConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRetentionConfigurations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRetentionConfigurations` | `xAmzTargetDescribeRetentionConfigurationsSchema` | `src/models/xamz-target-describe-retention-configurations.ts` |

### getAggregateComplianceDetailsByConfigRule

- **Signature**: `getAggregateComplianceDetailsByConfigRule(request: AwsConfig.GetAggregateComplianceDetailsByConfigRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetAggregateComplianceDetailsByConfigRuleError>`
- **Wire**: `POST /#GetAggregateComplianceDetailsByConfigRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetAggregateComplianceDetailsByConfigRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetAggregateComplianceDetailsByConfigRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAggregateComplianceDetailsByConfigRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAggregateComplianceDetailsByConfigRule` | `xAmzTargetGetAggregateComplianceDetailsByConfigRuleSchema` | `src/models/xamz-target-get-aggregate-compliance-details-by-config-rule.ts` |

### getAggregateConfigRuleComplianceSummary

- **Signature**: `getAggregateConfigRuleComplianceSummary(request: AwsConfig.GetAggregateConfigRuleComplianceSummaryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetAggregateConfigRuleComplianceSummaryError>`
- **Wire**: `POST /#GetAggregateConfigRuleComplianceSummary`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetAggregateConfigRuleComplianceSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetAggregateConfigRuleComplianceSummaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAggregateConfigRuleComplianceSummary` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAggregateConfigRuleComplianceSummary` | `xAmzTargetGetAggregateConfigRuleComplianceSummarySchema` | `src/models/xamz-target-get-aggregate-config-rule-compliance-summary.ts` |

### getAggregateConformancePackComplianceSummary

- **Signature**: `getAggregateConformancePackComplianceSummary(request: AwsConfig.GetAggregateConformancePackComplianceSummaryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetAggregateConformancePackComplianceSummaryError>`
- **Wire**: `POST /#GetAggregateConformancePackComplianceSummary`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetAggregateConformancePackComplianceSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetAggregateConformancePackComplianceSummaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAggregateConformancePackComplianceSummary` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAggregateConformancePackComplianceSummary` | `xAmzTargetGetAggregateConformancePackComplianceSummarySchema` | `src/models/xamz-target-get-aggregate-conformance-pack-compliance-summary.ts` |

### getAggregateDiscoveredResourceCounts

- **Signature**: `getAggregateDiscoveredResourceCounts(request: AwsConfig.GetAggregateDiscoveredResourceCountsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetAggregateDiscoveredResourceCountsError>`
- **Wire**: `POST /#GetAggregateDiscoveredResourceCounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetAggregateDiscoveredResourceCountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetAggregateDiscoveredResourceCountsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAggregateDiscoveredResourceCounts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAggregateDiscoveredResourceCounts` | `xAmzTargetGetAggregateDiscoveredResourceCountsSchema` | `src/models/xamz-target-get-aggregate-discovered-resource-counts.ts` |

### getAggregateResourceConfig

- **Signature**: `getAggregateResourceConfig(request: AwsConfig.GetAggregateResourceConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetAggregateResourceConfigError>`
- **Wire**: `POST /#GetAggregateResourceConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetAggregateResourceConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetAggregateResourceConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAggregateResourceConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAggregateResourceConfig` | `xAmzTargetGetAggregateResourceConfigSchema` | `src/models/xamz-target-get-aggregate-resource-config.ts` |

### getComplianceDetailsByConfigRule

- **Signature**: `getComplianceDetailsByConfigRule(request: AwsConfig.GetComplianceDetailsByConfigRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetComplianceDetailsByConfigRuleError>`
- **Wire**: `POST /#GetComplianceDetailsByConfigRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetComplianceDetailsByConfigRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetComplianceDetailsByConfigRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetComplianceDetailsByConfigRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetComplianceDetailsByConfigRule` | `xAmzTargetGetComplianceDetailsByConfigRuleSchema` | `src/models/xamz-target-get-compliance-details-by-config-rule.ts` |

### getComplianceDetailsByResource

- **Signature**: `getComplianceDetailsByResource(request: AwsConfig.GetComplianceDetailsByResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetComplianceDetailsByResourceError>`
- **Wire**: `POST /#GetComplianceDetailsByResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetComplianceDetailsByResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetComplianceDetailsByResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetComplianceDetailsByResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetComplianceDetailsByResource` | `xAmzTargetGetComplianceDetailsByResourceSchema` | `src/models/xamz-target-get-compliance-details-by-resource.ts` |

### getComplianceSummaryByConfigRule

- **Signature**: `getComplianceSummaryByConfigRule(request: AwsConfig.GetComplianceSummaryByConfigRuleRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#GetComplianceSummaryByConfigRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsConfig.GetComplianceSummaryByConfigRuleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetComplianceSummaryByConfigRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetComplianceSummaryByConfigRule` | `xAmzTargetGetComplianceSummaryByConfigRuleSchema` | `src/models/xamz-target-get-compliance-summary-by-config-rule.ts` |

### getComplianceSummaryByResourceType

- **Signature**: `getComplianceSummaryByResourceType(request: AwsConfig.GetComplianceSummaryByResourceTypeRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetComplianceSummaryByResourceTypeError>`
- **Wire**: `POST /#GetComplianceSummaryByResourceType`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetComplianceSummaryByResourceTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetComplianceSummaryByResourceTypeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetComplianceSummaryByResourceType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetComplianceSummaryByResourceType` | `xAmzTargetGetComplianceSummaryByResourceTypeSchema` | `src/models/xamz-target-get-compliance-summary-by-resource-type.ts` |

### getConformancePackComplianceDetails

- **Signature**: `getConformancePackComplianceDetails(request: AwsConfig.GetConformancePackComplianceDetailsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetConformancePackComplianceDetailsError>`
- **Wire**: `POST /#GetConformancePackComplianceDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetConformancePackComplianceDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetConformancePackComplianceDetailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetConformancePackComplianceDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetConformancePackComplianceDetails` | `xAmzTargetGetConformancePackComplianceDetailsSchema` | `src/models/xamz-target-get-conformance-pack-compliance-details.ts` |

### getConformancePackComplianceSummary

- **Signature**: `getConformancePackComplianceSummary(request: AwsConfig.GetConformancePackComplianceSummaryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetConformancePackComplianceSummaryError>`
- **Wire**: `POST /#GetConformancePackComplianceSummary`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetConformancePackComplianceSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetConformancePackComplianceSummaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetConformancePackComplianceSummary` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetConformancePackComplianceSummary` | `xAmzTargetGetConformancePackComplianceSummarySchema` | `src/models/xamz-target-get-conformance-pack-compliance-summary.ts` |

### getCustomRulePolicy

- **Signature**: `getCustomRulePolicy(request: AwsConfig.GetCustomRulePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetCustomRulePolicyError>`
- **Wire**: `POST /#GetCustomRulePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetCustomRulePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetCustomRulePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCustomRulePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCustomRulePolicy` | `xAmzTargetGetCustomRulePolicySchema` | `src/models/xamz-target-get-custom-rule-policy.ts` |

### getDiscoveredResourceCounts

- **Signature**: `getDiscoveredResourceCounts(request: AwsConfig.GetDiscoveredResourceCountsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetDiscoveredResourceCountsError>`
- **Wire**: `POST /#GetDiscoveredResourceCounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetDiscoveredResourceCountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetDiscoveredResourceCountsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDiscoveredResourceCounts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDiscoveredResourceCounts` | `xAmzTargetGetDiscoveredResourceCountsSchema` | `src/models/xamz-target-get-discovered-resource-counts.ts` |

### getOrganizationConfigRuleDetailedStatus

- **Signature**: `getOrganizationConfigRuleDetailedStatus(request: AwsConfig.GetOrganizationConfigRuleDetailedStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetOrganizationConfigRuleDetailedStatusError>`
- **Wire**: `POST /#GetOrganizationConfigRuleDetailedStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetOrganizationConfigRuleDetailedStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetOrganizationConfigRuleDetailedStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetOrganizationConfigRuleDetailedStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetOrganizationConfigRuleDetailedStatus` | `xAmzTargetGetOrganizationConfigRuleDetailedStatusSchema` | `src/models/xamz-target-get-organization-config-rule-detailed-status.ts` |

### getOrganizationConformancePackDetailedStatus

- **Signature**: `getOrganizationConformancePackDetailedStatus(request: AwsConfig.GetOrganizationConformancePackDetailedStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetOrganizationConformancePackDetailedStatusError>`
- **Wire**: `POST /#GetOrganizationConformancePackDetailedStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetOrganizationConformancePackDetailedStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetOrganizationConformancePackDetailedStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetOrganizationConformancePackDetailedStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetOrganizationConformancePackDetailedStatus` | `xAmzTargetGetOrganizationConformancePackDetailedStatusSchema` | `src/models/xamz-target-get-organization-conformance-pack-detailed-status.ts` |

### getOrganizationCustomRulePolicy

- **Signature**: `getOrganizationCustomRulePolicy(request: AwsConfig.GetOrganizationCustomRulePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetOrganizationCustomRulePolicyError>`
- **Wire**: `POST /#GetOrganizationCustomRulePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetOrganizationCustomRulePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetOrganizationCustomRulePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetOrganizationCustomRulePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetOrganizationCustomRulePolicy` | `xAmzTargetGetOrganizationCustomRulePolicySchema` | `src/models/xamz-target-get-organization-custom-rule-policy.ts` |

### getResourceConfigHistory

- **Signature**: `getResourceConfigHistory(request: AwsConfig.GetResourceConfigHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetResourceConfigHistoryError>`
- **Wire**: `POST /#GetResourceConfigHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetResourceConfigHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetResourceConfigHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetResourceConfigHistory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetResourceConfigHistory` | `xAmzTargetGetResourceConfigHistorySchema` | `src/models/xamz-target-get-resource-config-history.ts` |

### getResourceEvaluationSummary

- **Signature**: `getResourceEvaluationSummary(request: AwsConfig.GetResourceEvaluationSummaryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetResourceEvaluationSummaryError>`
- **Wire**: `POST /#GetResourceEvaluationSummary`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetResourceEvaluationSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetResourceEvaluationSummaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetResourceEvaluationSummary` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetResourceEvaluationSummary` | `xAmzTargetGetResourceEvaluationSummarySchema` | `src/models/xamz-target-get-resource-evaluation-summary.ts` |

### getStoredQuery

- **Signature**: `getStoredQuery(request: AwsConfig.GetStoredQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.GetStoredQueryError>`
- **Wire**: `POST /#GetStoredQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.GetStoredQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.GetStoredQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetStoredQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetStoredQuery` | `xAmzTargetGetStoredQuerySchema` | `src/models/xamz-target-get-stored-query.ts` |

### listAggregateDiscoveredResources

- **Signature**: `listAggregateDiscoveredResources(request: AwsConfig.ListAggregateDiscoveredResourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.ListAggregateDiscoveredResourcesError>`
- **Wire**: `POST /#ListAggregateDiscoveredResources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.ListAggregateDiscoveredResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.ListAggregateDiscoveredResourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAggregateDiscoveredResources` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAggregateDiscoveredResources` | `xAmzTargetListAggregateDiscoveredResourcesSchema` | `src/models/xamz-target-list-aggregate-discovered-resources.ts` |

### listConformancePackComplianceScores

- **Signature**: `listConformancePackComplianceScores(request: AwsConfig.ListConformancePackComplianceScoresRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.ListConformancePackComplianceScoresError>`
- **Wire**: `POST /#ListConformancePackComplianceScores`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.ListConformancePackComplianceScoresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.ListConformancePackComplianceScoresRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListConformancePackComplianceScores` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListConformancePackComplianceScores` | `xAmzTargetListConformancePackComplianceScoresSchema` | `src/models/xamz-target-list-conformance-pack-compliance-scores.ts` |

### listDiscoveredResources

- **Signature**: `listDiscoveredResources(request: AwsConfig.ListDiscoveredResourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.ListDiscoveredResourcesError>`
- **Wire**: `POST /#ListDiscoveredResources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.ListDiscoveredResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.ListDiscoveredResourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDiscoveredResources` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDiscoveredResources` | `xAmzTargetListDiscoveredResourcesSchema` | `src/models/xamz-target-list-discovered-resources.ts` |

### listResourceEvaluations

- **Signature**: `listResourceEvaluations(request: AwsConfig.ListResourceEvaluationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.ListResourceEvaluationsError>`
- **Wire**: `POST /#ListResourceEvaluations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.ListResourceEvaluationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.ListResourceEvaluationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListResourceEvaluations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListResourceEvaluations` | `xAmzTargetListResourceEvaluationsSchema` | `src/models/xamz-target-list-resource-evaluations.ts` |

### listStoredQueries

- **Signature**: `listStoredQueries(request: AwsConfig.ListStoredQueriesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.ListStoredQueriesError>`
- **Wire**: `POST /#ListStoredQueries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.ListStoredQueriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.ListStoredQueriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListStoredQueries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListStoredQueries` | `xAmzTargetListStoredQueriesSchema` | `src/models/xamz-target-list-stored-queries.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: AwsConfig.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### putAggregationAuthorization

- **Signature**: `putAggregationAuthorization(request: AwsConfig.PutAggregationAuthorizationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutAggregationAuthorizationError>`
- **Wire**: `POST /#PutAggregationAuthorization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutAggregationAuthorizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutAggregationAuthorizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAggregationAuthorization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAggregationAuthorization` | `xAmzTargetPutAggregationAuthorizationSchema` | `src/models/xamz-target-put-aggregation-authorization.ts` |

### putConfigRule

- **Signature**: `putConfigRule(request: AwsConfig.PutConfigRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutConfigRuleError>`
- **Wire**: `POST /#PutConfigRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutConfigRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutConfigRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutConfigRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutConfigRule` | `xAmzTargetPutConfigRuleSchema` | `src/models/xamz-target-put-config-rule.ts` |

### putConfigurationAggregator

- **Signature**: `putConfigurationAggregator(request: AwsConfig.PutConfigurationAggregatorRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutConfigurationAggregatorError>`
- **Wire**: `POST /#PutConfigurationAggregator`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutConfigurationAggregatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutConfigurationAggregatorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutConfigurationAggregator` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutConfigurationAggregator` | `xAmzTargetPutConfigurationAggregatorSchema` | `src/models/xamz-target-put-configuration-aggregator.ts` |

### putConfigurationRecorder

- **Signature**: `putConfigurationRecorder(request: AwsConfig.PutConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutConfigurationRecorderError>`
- **Wire**: `POST /#PutConfigurationRecorder`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutConfigurationRecorderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutConfigurationRecorderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutConfigurationRecorder` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutConfigurationRecorder` | `xAmzTargetPutConfigurationRecorderSchema` | `src/models/xamz-target-put-configuration-recorder.ts` |

### putConformancePack

- **Signature**: `putConformancePack(request: AwsConfig.PutConformancePackRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutConformancePackError>`
- **Wire**: `POST /#PutConformancePack`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutConformancePackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutConformancePackRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutConformancePack` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutConformancePack` | `xAmzTargetPutConformancePackSchema` | `src/models/xamz-target-put-conformance-pack.ts` |

### putDeliveryChannel

- **Signature**: `putDeliveryChannel(request: AwsConfig.PutDeliveryChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutDeliveryChannelError>`
- **Wire**: `POST /#PutDeliveryChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutDeliveryChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutDeliveryChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutDeliveryChannel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutDeliveryChannel` | `xAmzTargetPutDeliveryChannelSchema` | `src/models/xamz-target-put-delivery-channel.ts` |

### putEvaluations

- **Signature**: `putEvaluations(request: AwsConfig.PutEvaluationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutEvaluationsError>`
- **Wire**: `POST /#PutEvaluations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutEvaluationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutEvaluationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutEvaluations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutEvaluations` | `xAmzTargetPutEvaluationsSchema` | `src/models/xamz-target-put-evaluations.ts` |

### putExternalEvaluation

- **Signature**: `putExternalEvaluation(request: AwsConfig.PutExternalEvaluationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutExternalEvaluationError>`
- **Wire**: `POST /#PutExternalEvaluation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutExternalEvaluationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutExternalEvaluationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutExternalEvaluation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutExternalEvaluation` | `xAmzTargetPutExternalEvaluationSchema` | `src/models/xamz-target-put-external-evaluation.ts` |

### putOrganizationConfigRule

- **Signature**: `putOrganizationConfigRule(request: AwsConfig.PutOrganizationConfigRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutOrganizationConfigRuleError>`
- **Wire**: `POST /#PutOrganizationConfigRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutOrganizationConfigRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutOrganizationConfigRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutOrganizationConfigRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutOrganizationConfigRule` | `xAmzTargetPutOrganizationConfigRuleSchema` | `src/models/xamz-target-put-organization-config-rule.ts` |

### putOrganizationConformancePack

- **Signature**: `putOrganizationConformancePack(request: AwsConfig.PutOrganizationConformancePackRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutOrganizationConformancePackError>`
- **Wire**: `POST /#PutOrganizationConformancePack`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutOrganizationConformancePackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutOrganizationConformancePackRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutOrganizationConformancePack` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutOrganizationConformancePack` | `xAmzTargetPutOrganizationConformancePackSchema` | `src/models/xamz-target-put-organization-conformance-pack.ts` |

### putRemediationConfigurations

- **Signature**: `putRemediationConfigurations(request: AwsConfig.PutRemediationConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutRemediationConfigurationsError>`
- **Wire**: `POST /#PutRemediationConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutRemediationConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutRemediationConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRemediationConfigurations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRemediationConfigurations` | `xAmzTargetPutRemediationConfigurationsSchema` | `src/models/xamz-target-put-remediation-configurations.ts` |

### putRemediationExceptions

- **Signature**: `putRemediationExceptions(request: AwsConfig.PutRemediationExceptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutRemediationExceptionsError>`
- **Wire**: `POST /#PutRemediationExceptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutRemediationExceptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutRemediationExceptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRemediationExceptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRemediationExceptions` | `xAmzTargetPutRemediationExceptionsSchema` | `src/models/xamz-target-put-remediation-exceptions.ts` |

### putResourceConfig

- **Signature**: `putResourceConfig(request: AwsConfig.PutResourceConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutResourceConfigError>`
- **Wire**: `POST /#PutResourceConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutResourceConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutResourceConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutResourceConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutResourceConfig` | `xAmzTargetPutResourceConfigSchema` | `src/models/xamz-target-put-resource-config.ts` |

### putRetentionConfiguration

- **Signature**: `putRetentionConfiguration(request: AwsConfig.PutRetentionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutRetentionConfigurationError>`
- **Wire**: `POST /#PutRetentionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutRetentionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutRetentionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRetentionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRetentionConfiguration` | `xAmzTargetPutRetentionConfigurationSchema` | `src/models/xamz-target-put-retention-configuration.ts` |

### putStoredQuery

- **Signature**: `putStoredQuery(request: AwsConfig.PutStoredQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.PutStoredQueryError>`
- **Wire**: `POST /#PutStoredQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.PutStoredQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.PutStoredQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutStoredQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutStoredQuery` | `xAmzTargetPutStoredQuerySchema` | `src/models/xamz-target-put-stored-query.ts` |

### selectAggregateResourceConfig

- **Signature**: `selectAggregateResourceConfig(request: AwsConfig.SelectAggregateResourceConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.SelectAggregateResourceConfigError>`
- **Wire**: `POST /#SelectAggregateResourceConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.SelectAggregateResourceConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.SelectAggregateResourceConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSelectAggregateResourceConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSelectAggregateResourceConfig` | `xAmzTargetSelectAggregateResourceConfigSchema` | `src/models/xamz-target-select-aggregate-resource-config.ts` |

### selectResourceConfig

- **Signature**: `selectResourceConfig(request: AwsConfig.SelectResourceConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.SelectResourceConfigError>`
- **Wire**: `POST /#SelectResourceConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.SelectResourceConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.SelectResourceConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSelectResourceConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSelectResourceConfig` | `xAmzTargetSelectResourceConfigSchema` | `src/models/xamz-target-select-resource-config.ts` |

### startConfigRulesEvaluation

- **Signature**: `startConfigRulesEvaluation(request: AwsConfig.StartConfigRulesEvaluationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.StartConfigRulesEvaluationError>`
- **Wire**: `POST /#StartConfigRulesEvaluation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.StartConfigRulesEvaluationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.StartConfigRulesEvaluationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartConfigRulesEvaluation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartConfigRulesEvaluation` | `xAmzTargetStartConfigRulesEvaluationSchema` | `src/models/xamz-target-start-config-rules-evaluation.ts` |

### startConfigurationRecorder

- **Signature**: `startConfigurationRecorder(request: AwsConfig.StartConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.StartConfigurationRecorderError>`
- **Wire**: `POST /#StartConfigurationRecorder`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.StartConfigurationRecorderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.StartConfigurationRecorderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartConfigurationRecorder` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartConfigurationRecorder` | `xAmzTargetStartConfigurationRecorderSchema` | `src/models/xamz-target-start-configuration-recorder.ts` |

### startRemediationExecution

- **Signature**: `startRemediationExecution(request: AwsConfig.StartRemediationExecutionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.StartRemediationExecutionError>`
- **Wire**: `POST /#StartRemediationExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.StartRemediationExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.StartRemediationExecutionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartRemediationExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartRemediationExecution` | `xAmzTargetStartRemediationExecutionSchema` | `src/models/xamz-target-start-remediation-execution.ts` |

### startResourceEvaluation

- **Signature**: `startResourceEvaluation(request: AwsConfig.StartResourceEvaluationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.StartResourceEvaluationError>`
- **Wire**: `POST /#StartResourceEvaluation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.StartResourceEvaluationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.StartResourceEvaluationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartResourceEvaluation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartResourceEvaluation` | `xAmzTargetStartResourceEvaluationSchema` | `src/models/xamz-target-start-resource-evaluation.ts` |

### stopConfigurationRecorder

- **Signature**: `stopConfigurationRecorder(request: AwsConfig.StopConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.StopConfigurationRecorderError>`
- **Wire**: `POST /#StopConfigurationRecorder`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.StopConfigurationRecorderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.StopConfigurationRecorderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopConfigurationRecorder` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopConfigurationRecorder` | `xAmzTargetStopConfigurationRecorderSchema` | `src/models/xamz-target-stop-configuration-recorder.ts` |

### tagResource

- **Signature**: `tagResource(request: AwsConfig.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: AwsConfig.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsConfig.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `AwsConfig.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsConfig.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

