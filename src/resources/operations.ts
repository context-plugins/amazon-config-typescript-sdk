import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAssociateResourceTypesSchema,
  type XAmzTargetAssociateResourceTypes,
} from "../models/xamz-target-associate-resource-types.js";
import {
  xAmzTargetDeleteServiceLinkedConfigurationRecorderSchema,
  type XAmzTargetDeleteServiceLinkedConfigurationRecorder,
} from "../models/xamz-target-delete-service-linked-configuration-recorder.js";
import {
  xAmzTargetDeliverConfigSnapshotSchema,
  type XAmzTargetDeliverConfigSnapshot,
} from "../models/xamz-target-deliver-config-snapshot.js";
import {
  xAmzTargetDisassociateResourceTypesSchema,
  type XAmzTargetDisassociateResourceTypes,
} from "../models/xamz-target-disassociate-resource-types.js";
import {
  xAmzTargetListConfigurationRecordersSchema,
  type XAmzTargetListConfigurationRecorders,
} from "../models/xamz-target-list-configuration-recorders.js";
import {
  xAmzTargetPutServiceLinkedConfigurationRecorderSchema,
  type XAmzTargetPutServiceLinkedConfigurationRecorder,
} from "../models/xamz-target-put-service-linked-configuration-recorder.js";
import {
  xAmzTargetPutThirdPartyServiceLinkedConfigurationRecorderSchema,
  type XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder,
} from "../models/xamz-target-put-third-party-service-linked-configuration-recorder.js";
import {
  xAmzTargetSelectAggregateResourceConfigSchema,
  type XAmzTargetSelectAggregateResourceConfig,
} from "../models/xamz-target-select-aggregate-resource-config.js";
import {
  xAmzTargetSelectResourceConfigSchema,
  type XAmzTargetSelectResourceConfig,
} from "../models/xamz-target-select-resource-config.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Resource Types
   *
   * @remarks
   * Adds all resource types specified in the ResourceTypes list to the RecordingGroup of specified
   * configuration recorder and includes those resource types when recording. For this operation,
   * the specified configuration recorder must use a RecordingStrategy that is either
   * INCLUSION_BY_RESOURCE_TYPES or EXCLUSION_BY_RESOURCE_TYPES.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateResourceTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateResourceTypes(
    request: Operations.AssociateResourceTypesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AssociateResourceTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateResourceTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAssociateResourceTypesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AssociateResourceTypesError,
      },
      options,
    );
  }

  /**
   * Delete Service Linked Configuration Recorder
   *
   * @remarks
   * Deletes an existing service-linked configuration recorder. This operation does not delete the
   * configuration information that was previously recorded. You will be able to access the
   * previously recorded information by using the GetResourceConfigHistory operation, but you will
   * not be able to access this information in the Config console until you have created a new
   * service-linked configuration recorder for the same service. The recording scope determines if
   * you receive configuration items The recording scope is set by the service that is linked to the
   * configuration recorder and determines whether you receive configuration items (CIs) in the
   * delivery channel. If the recording scope is internal, you will not receive CIs in the delivery
   * channel.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteServiceLinkedConfigurationRecorderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteServiceLinkedConfigurationRecorder(
    request: Operations.DeleteServiceLinkedConfigurationRecorderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteServiceLinkedConfigurationRecorderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteServiceLinkedConfigurationRecorder"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteServiceLinkedConfigurationRecorderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteServiceLinkedConfigurationRecorderError,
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
   * @throws {@link Operations.DeliverConfigSnapshot2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deliverConfigSnapshot2(
    request: Operations.DeliverConfigSnapshot2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeliverConfigSnapshot2Error> {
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
        errorFactory: Operations.DeliverConfigSnapshot2Error,
      },
      options,
    );
  }

  /**
   * Disassociate Resource Types
   *
   * @remarks
   * Removes all resource types specified in the ResourceTypes list from the RecordingGroup of
   * configuration recorder and excludes these resource types when recording. For this operation,
   * the configuration recorder must use a RecordingStrategy that is either
   * INCLUSION_BY_RESOURCE_TYPES or EXCLUSION_BY_RESOURCE_TYPES.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateResourceTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateResourceTypes(
    request: Operations.DisassociateResourceTypesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisassociateResourceTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateResourceTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateResourceTypesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisassociateResourceTypesError,
      },
      options,
    );
  }

  /**
   * List Configuration Recorders
   *
   * @remarks
   * Returns a list of configuration recorders depending on the filters you specify.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListConfigurationRecordersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConfigurationRecorders(
    request: Operations.ListConfigurationRecordersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListConfigurationRecordersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListConfigurationRecorders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListConfigurationRecordersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListConfigurationRecordersError,
      },
      options,
    );
  }

  /**
   * Put Service Linked Configuration Recorder
   *
   * @remarks
   * Creates a service-linked configuration recorder that is linked to a specific Amazon Web
   * Services service based on the ServicePrincipal you specify. The configuration recorder's name,
   * recordingGroup, recordingMode, and recordingScope is set by the service that is linked to the
   * configuration recorder. For more information and a list of supported services/service
   * principals, see Working with the Configuration Recorder in the Config Developer Guide. This API
   * creates a service-linked role AWSServiceRoleForConfig in your account. The service-linked role
   * is created only when the role does not exist in your account. The recording scope determines if
   * you receive configuration items The recording scope is set by the service that is linked to the
   * configuration recorder and determines whether you receive configuration items (CIs) in the
   * delivery channel. If the recording scope is internal, you will not receive CIs in the delivery
   * channel. Tags are added at creation and cannot be updated with this operation Use TagResource
   * and UntagResource to update tags after creation.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutServiceLinkedConfigurationRecorderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putServiceLinkedConfigurationRecorder(
    request: Operations.PutServiceLinkedConfigurationRecorderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutServiceLinkedConfigurationRecorderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutServiceLinkedConfigurationRecorder"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutServiceLinkedConfigurationRecorderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutServiceLinkedConfigurationRecorderError,
      },
      options,
    );
  }

  /**
   * Put Third Party Service Linked Configuration Recorder
   *
   * @remarks
   * Creates or updates a service-linked configuration recorder that is linked to a third-party
   * cloud service provider based on the ConnectorArn you specify. The configuration recorder's
   * name, recordingGroup, recordingMode, and recordingScope is set by the service that is linked to
   * the configuration recorder. If a service-linked configuration recorder already exists for the
   * specified service principal and connector, calling this operation again updates the
   * ScopeConfiguration. This operation can only be called by the Amazon Web Services service linked
   * to the configuration recorder Customers cannot call this operation directly. Only the linked
   * Amazon Web Services service can create or update the service-linked configuration recorder.
   * Tags are added at creation and cannot be updated with this operation Use TagResource and
   * UntagResource to update tags after creation.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutThirdPartyServiceLinkedConfigurationRecorderError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putThirdPartyServiceLinkedConfigurationRecorder(
    request: Operations.PutThirdPartyServiceLinkedConfigurationRecorderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutThirdPartyServiceLinkedConfigurationRecorderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutThirdPartyServiceLinkedConfigurationRecorder"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutThirdPartyServiceLinkedConfigurationRecorderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutThirdPartyServiceLinkedConfigurationRecorderError,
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
   * @throws {@link Operations.SelectAggregateResourceConfig2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  selectAggregateResourceConfig2(
    request: Operations.SelectAggregateResourceConfig2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SelectAggregateResourceConfig2Error> {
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
        errorFactory: Operations.SelectAggregateResourceConfig2Error,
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
   * @throws {@link Operations.SelectResourceConfig2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConfigError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  selectResourceConfig2(
    request: Operations.SelectResourceConfig2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SelectResourceConfig2Error> {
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
        errorFactory: Operations.SelectResourceConfig2Error,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AssociateResourceTypesRequestParams = {
    xAmzTarget: XAmzTargetAssociateResourceTypes;
  };

  export class AssociateResourceTypesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateResourceTypesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteServiceLinkedConfigurationRecorderRequestParams = {
    xAmzTarget: XAmzTargetDeleteServiceLinkedConfigurationRecorder;
  };

  export class DeleteServiceLinkedConfigurationRecorderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteServiceLinkedConfigurationRecorderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeliverConfigSnapshot2Request = {
    xAmzTarget: XAmzTargetDeliverConfigSnapshot;
  };

  export class DeliverConfigSnapshot2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeliverConfigSnapshot2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateResourceTypesRequestParams = {
    xAmzTarget: XAmzTargetDisassociateResourceTypes;
  };

  export class DisassociateResourceTypesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateResourceTypesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListConfigurationRecordersRequestParams = {
    xAmzTarget: XAmzTargetListConfigurationRecorders;
  };

  export class ListConfigurationRecordersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListConfigurationRecordersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutServiceLinkedConfigurationRecorderRequestParams = {
    xAmzTarget: XAmzTargetPutServiceLinkedConfigurationRecorder;
  };

  export class PutServiceLinkedConfigurationRecorderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutServiceLinkedConfigurationRecorderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutThirdPartyServiceLinkedConfigurationRecorderRequestParams = {
    xAmzTarget: XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder;
  };

  export class PutThirdPartyServiceLinkedConfigurationRecorderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutThirdPartyServiceLinkedConfigurationRecorderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SelectAggregateResourceConfig2Request = {
    xAmzTarget: XAmzTargetSelectAggregateResourceConfig;
  };

  export class SelectAggregateResourceConfig2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SelectAggregateResourceConfig2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SelectResourceConfig2Request = {
    xAmzTarget: XAmzTargetSelectResourceConfig;
  };

  export class SelectResourceConfig2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SelectResourceConfig2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
