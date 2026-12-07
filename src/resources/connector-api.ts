import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsConfigConnectorApiSchema,
  type XAmzTargetAwsConfigConnectorApi,
} from "../models/xamz-target-aws-config-connector-api.js";
import {
  xAmzTargetGetConnectorSchema,
  type XAmzTargetGetConnector,
} from "../models/xamz-target-get-connector.js";
import {
  xAmzTargetListConnectorsSchema,
  type XAmzTargetListConnectors,
} from "../models/xamz-target-list-connectors.js";
import {
  xAmzTargetPutConnectorSchema,
  type XAmzTargetPutConnector,
} from "../models/xamz-target-put-connector.js";
import type { Servers } from "../servers.js";

export class ConnectorApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Connector
   *
   * @remarks
   * Deletes the specified connector.
   *
   * @returns Success
   *
   * @throws {@link ConnectorApi.DeleteConnectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConnector(
    request: ConnectorApi.DeleteConnectorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ConnectorApi.DeleteConnectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteConnector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAwsConfigConnectorApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ConnectorApi.DeleteConnectorError,
      },
      options,
    );
  }

  /**
   * Get Connector
   *
   * @remarks
   * Returns the details of the specified connector.
   *
   * @returns Success
   *
   * @throws {@link ConnectorApi.GetConnectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnector(
    request: ConnectorApi.GetConnectorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ConnectorApi.GetConnectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetConnector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetConnectorSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ConnectorApi.GetConnectorError,
      },
      options,
    );
  }

  /**
   * List Connectors
   *
   * @remarks
   * Returns a list of connectors depending on the filters you specify.
   *
   * @returns Success
   *
   * @throws {@link ConnectorApi.ListConnectorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConnectors(
    request: ConnectorApi.ListConnectorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ConnectorApi.ListConnectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListConnectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListConnectorsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ConnectorApi.ListConnectorsError,
      },
      options,
    );
  }

  /**
   * Put Connector
   *
   * @remarks
   * Creates a connector that specifies the connection between a third-party cloud service provider
   * and Config. A connector is required to create a service-linked configuration recorder for a
   * third-party cloud service provider using the PutThirdPartyServiceLinkedConfigurationRecorder
   * operation. This API creates a service-linked role AWSServiceRoleForConfigThirdParty in your
   * account. The service-linked role is created only when the role does not exist in your account.
   * Connectors cannot be updated To update the connector configuration, you must delete all
   * associated configuration recorders, delete the connector, and recreate it with the updated
   * configuration. Tags are added at creation and cannot be updated with this operation Use
   * TagResource and UntagResource to update tags after creation.
   *
   * @returns Success
   *
   * @throws {@link ConnectorApi.PutConnectorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putConnector(
    request: ConnectorApi.PutConnectorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ConnectorApi.PutConnectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutConnector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutConnectorSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ConnectorApi.PutConnectorError,
      },
      options,
    );
  }
}

export namespace ConnectorApi {
  export type DeleteConnectorRequestParams = {
    xAmzTarget: XAmzTargetAwsConfigConnectorApi;
  };

  export class DeleteConnectorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetConnectorRequestParams = {
    xAmzTarget: XAmzTargetGetConnector;
  };

  export class GetConnectorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListConnectorsRequestParams = {
    xAmzTarget: XAmzTargetListConnectors;
  };

  export class ListConnectorsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListConnectorsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutConnectorRequestParams = {
    xAmzTarget: XAmzTargetPutConnector;
  };

  export class PutConnectorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutConnectorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
