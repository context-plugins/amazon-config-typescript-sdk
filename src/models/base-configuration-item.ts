import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationItemStatusSchema, type ConfigurationItemStatus } from "./configuration-item-status.js";
import { recordingFrequencySchema, type RecordingFrequency } from "./recording-frequency.js";
import {
  resourceTypeVariantEjrbebSchema,
  type ResourceTypeVariantEjrbeb,
} from "./resource-type-variant-ejrbeb.js";

export type BaseConfigurationItem = {
  /** The version number of the resource configuration. */
  version?: string;
  /** The 12-digit Amazon Web Services account ID associated with the resource. */
  accountId?: string;
  /** The time when the recording of configuration changes was initiated for the resource. */
  configurationItemCaptureTime?: Date;
  /**
   * The configuration item status. Valid values include: OK – The resource configuration has been
   * updated. ResourceDiscovered – The resource was newly discovered. ResourceNotRecorded – The
   * resource was discovered, but its configuration was not recorded since the recorder doesn't
   * record resources of this type. ResourceDeleted – The resource was deleted
   * ResourceDeletedNotRecorded – The resource was deleted, but its configuration was not recorded
   * since the recorder doesn't record resources of this type.
   */
  configurationItemStatus?: ConfigurationItemStatus;
  /** An identifier that indicates the ordering of the configuration items of a resource. */
  configurationStateId?: string;
  /** The Amazon Resource Name (ARN) of the resource. */
  arn?: string;
  /** The type of Amazon Web Services resource. */
  resourceType?: ResourceTypeVariantEjrbeb;
  /** The ID of the resource (for example., sg-xxxxxx). */
  resourceId?: string;
  /** The custom name of the resource, if available. */
  resourceName?: string;
  /** The region where the resource resides. */
  awsRegion?: string;
  /** The Availability Zone associated with the resource. */
  availabilityZone?: string;
  /** The time stamp when the resource was created. */
  resourceCreationTime?: Date;
  /**
   * A JSON-encoded string that contains the contents for the resource configuration. This string
   * needs to be deserialized using json.loads() before you can access the contents.
   */
  configuration?: string;
  /**
   * A string to string map that contains additional contents for the resource configuration.Config
   * returns this field for certain resource types to supplement the information returned for the
   * configuration field. This string needs to be deserialized using json.loads() before you can
   * access the contents.
   */
  supplementaryConfiguration?: Record<string, string>;
  /**
   * The recording frequency that Config uses to record configuration changes for the resource. This
   * field only appears in the API response when DAILY recording is enabled for a resource type. If
   * this field is not present, CONTINUOUS recording is enabled for that resource type. For more
   * information on daily recording and continuous recording, see Recording Frequency in the Config
   * Developer Guide.
   */
  recordingFrequency?: RecordingFrequency;
  /**
   * The time when configuration changes for the resource were delivered. This field is optional and
   * is not guaranteed to be present in a configuration item (CI). If you are using daily recording,
   * this field will be populated. However, if you are using continuous recording, this field will
   * be omitted since the delivery time is instantaneous as the CI is available right away. For more
   * information on daily recording and continuous recording, see Recording Frequency in the Config
   * Developer Guide.
   */
  configurationItemDeliveryTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const baseConfigurationItemSchema: Schema<BaseConfigurationItem> = s.object<BaseConfigurationItem>(
  {
    version: s.optional(s.string()),
    accountId: s.optional(s.string()),
    configurationItemCaptureTime: s.optional(s.dateTime()),
    configurationItemStatus: s.optional(s.lazy(() => configurationItemStatusSchema)),
    configurationStateId: s.optional(s.string()),
    arn: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeVariantEjrbebSchema)),
    resourceId: s.optional(s.string()),
    resourceName: s.optional(s.string()),
    awsRegion: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    resourceCreationTime: s.optional(s.dateTime()),
    configuration: s.optional(s.string()),
    supplementaryConfiguration: s.optional(s.record(s.string(), s.string())),
    recordingFrequency: s.optional(s.lazy(() => recordingFrequencySchema)),
    configurationItemDeliveryTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
