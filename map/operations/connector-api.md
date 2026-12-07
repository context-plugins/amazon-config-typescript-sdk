<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConnectorApi — operations

Accessor: `client.connectorApi` · Source: `src/resources/connector-api.ts` · 4 operations · Request and error types: namespace `ConnectorApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-config`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteConnector

- **Signature**: `deleteConnector(request: ConnectorApi.DeleteConnectorRequestParams, options?: RequestOptions): ApiPromise<undefined, ConnectorApi.DeleteConnectorError>`
- **Wire**: `POST /#DeleteConnector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `ConnectorApi.DeleteConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectorApi.DeleteConnectorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsConfigConnectorApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsConfigConnectorApi` | `xAmzTargetAwsConfigConnectorApiSchema` | `src/models/xamz-target-aws-config-connector-api.ts` |

### getConnector

- **Signature**: `getConnector(request: ConnectorApi.GetConnectorRequestParams, options?: RequestOptions): ApiPromise<undefined, ConnectorApi.GetConnectorError>`
- **Wire**: `POST /#GetConnector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `ConnectorApi.GetConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectorApi.GetConnectorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetConnector` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetConnector` | `xAmzTargetGetConnectorSchema` | `src/models/xamz-target-get-connector.ts` |

### listConnectors

- **Signature**: `listConnectors(request: ConnectorApi.ListConnectorsRequestParams, options?: RequestOptions): ApiPromise<undefined, ConnectorApi.ListConnectorsError>`
- **Wire**: `POST /#ListConnectors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `ConnectorApi.ListConnectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectorApi.ListConnectorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListConnectors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListConnectors` | `xAmzTargetListConnectorsSchema` | `src/models/xamz-target-list-connectors.ts` |

### putConnector

- **Signature**: `putConnector(request: ConnectorApi.PutConnectorRequestParams, options?: RequestOptions): ApiPromise<undefined, ConnectorApi.PutConnectorError>`
- **Wire**: `POST /#PutConnector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConfigError` with `kind: "api"`, an instance of `ConnectorApi.PutConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectorApi.PutConnectorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutConnector` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutConnector` | `xAmzTargetPutConnectorSchema` | `src/models/xamz-target-put-connector.ts` |

