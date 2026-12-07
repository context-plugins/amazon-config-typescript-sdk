<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 9 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-config`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateResourceTypes

- **Signature**: `associateResourceTypes(request: Operations.AssociateResourceTypesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AssociateResourceTypesError>`
- **Wire**: `POST /#AssociateResourceTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `Operations.AssociateResourceTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateResourceTypesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociateResourceTypes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociateResourceTypes` | `xAmzTargetAssociateResourceTypesSchema` | `src/models/xamz-target-associate-resource-types.ts` |

### deleteServiceLinkedConfigurationRecorder

- **Signature**: `deleteServiceLinkedConfigurationRecorder(request: Operations.DeleteServiceLinkedConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteServiceLinkedConfigurationRecorderError>`
- **Wire**: `POST /#DeleteServiceLinkedConfigurationRecorder`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `Operations.DeleteServiceLinkedConfigurationRecorderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteServiceLinkedConfigurationRecorderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteServiceLinkedConfigurationRecorder` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteServiceLinkedConfigurationRecorder` | `xAmzTargetDeleteServiceLinkedConfigurationRecorderSchema` | `src/models/xamz-target-delete-service-linked-configuration-recorder.ts` |

### deliverConfigSnapshot2

- **Signature**: `deliverConfigSnapshot2(request: Operations.DeliverConfigSnapshot2Request, options?: RequestOptions): ApiPromise<undefined, Operations.DeliverConfigSnapshot2Error>`
- **Wire**: `POST /#DeliverConfigSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `Operations.DeliverConfigSnapshot2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeliverConfigSnapshot2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeliverConfigSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeliverConfigSnapshot` | `xAmzTargetDeliverConfigSnapshotSchema` | `src/models/xamz-target-deliver-config-snapshot.ts` |

### disassociateResourceTypes

- **Signature**: `disassociateResourceTypes(request: Operations.DisassociateResourceTypesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DisassociateResourceTypesError>`
- **Wire**: `POST /#DisassociateResourceTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `Operations.DisassociateResourceTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateResourceTypesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateResourceTypes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateResourceTypes` | `xAmzTargetDisassociateResourceTypesSchema` | `src/models/xamz-target-disassociate-resource-types.ts` |

### listConfigurationRecorders

- **Signature**: `listConfigurationRecorders(request: Operations.ListConfigurationRecordersRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListConfigurationRecordersError>`
- **Wire**: `POST /#ListConfigurationRecorders`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `Operations.ListConfigurationRecordersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListConfigurationRecordersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListConfigurationRecorders` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListConfigurationRecorders` | `xAmzTargetListConfigurationRecordersSchema` | `src/models/xamz-target-list-configuration-recorders.ts` |

### putServiceLinkedConfigurationRecorder

- **Signature**: `putServiceLinkedConfigurationRecorder(request: Operations.PutServiceLinkedConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutServiceLinkedConfigurationRecorderError>`
- **Wire**: `POST /#PutServiceLinkedConfigurationRecorder`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `Operations.PutServiceLinkedConfigurationRecorderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutServiceLinkedConfigurationRecorderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutServiceLinkedConfigurationRecorder` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutServiceLinkedConfigurationRecorder` | `xAmzTargetPutServiceLinkedConfigurationRecorderSchema` | `src/models/xamz-target-put-service-linked-configuration-recorder.ts` |

### putThirdPartyServiceLinkedConfigurationRecorder

- **Signature**: `putThirdPartyServiceLinkedConfigurationRecorder(request: Operations.PutThirdPartyServiceLinkedConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutThirdPartyServiceLinkedConfigurationRecorderError>`
- **Wire**: `POST /#PutThirdPartyServiceLinkedConfigurationRecorder`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `Operations.PutThirdPartyServiceLinkedConfigurationRecorderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutThirdPartyServiceLinkedConfigurationRecorderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder` | `xAmzTargetPutThirdPartyServiceLinkedConfigurationRecorderSchema` | `src/models/xamz-target-put-third-party-service-linked-configuration-recorder.ts` |

### selectAggregateResourceConfig2

- **Signature**: `selectAggregateResourceConfig2(request: Operations.SelectAggregateResourceConfig2Request, options?: RequestOptions): ApiPromise<undefined, Operations.SelectAggregateResourceConfig2Error>`
- **Wire**: `POST /#SelectAggregateResourceConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `Operations.SelectAggregateResourceConfig2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SelectAggregateResourceConfig2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSelectAggregateResourceConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSelectAggregateResourceConfig` | `xAmzTargetSelectAggregateResourceConfigSchema` | `src/models/xamz-target-select-aggregate-resource-config.ts` |

### selectResourceConfig2

- **Signature**: `selectResourceConfig2(request: Operations.SelectResourceConfig2Request, options?: RequestOptions): ApiPromise<undefined, Operations.SelectResourceConfig2Error>`
- **Wire**: `POST /#SelectResourceConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `Operations.SelectResourceConfig2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SelectResourceConfig2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSelectResourceConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSelectResourceConfig` | `xAmzTargetSelectResourceConfigSchema` | `src/models/xamz-target-select-resource-config.ts` |

