import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configSnapshotDeliveryPropertiesSchema,
  type ConfigSnapshotDeliveryProperties,
} from "./config-snapshot-delivery-properties.js";

export type DeliveryChannel = {
  /**
   * The name of the delivery channel. By default, Config assigns the name "default" when creating
   * the delivery channel. To change the delivery channel name, you must use the
   * DeleteDeliveryChannel action to delete your current delivery channel, and then you must use the
   * PutDeliveryChannel command to create a delivery channel that has the desired name.
   */
  name?: string;
  /**
   * The name of the Amazon S3 bucket to which Config delivers configuration snapshots and
   * configuration history files. If you specify a bucket that belongs to another Amazon Web
   * Services account, that bucket must have policies that grant access permissions to Config. For
   * more information, see Permissions for the Amazon S3 Bucket in the Config Developer Guide.
   */
  s3BucketName?: string;
  /** The prefix for the specified Amazon S3 bucket. */
  s3KeyPrefix?: string;
  /**
   * The Amazon Resource Name (ARN) of the Key Management Service (KMS ) KMS key (KMS key) used to
   * encrypt objects delivered by Config. Must belong to the same Region as the destination S3
   * bucket.
   */
  s3KmsKeyArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon SNS topic to which Config sends notifications
   * about configuration changes. If you choose a topic from another account, the topic must have
   * policies that grant access permissions to Config. For more information, see Permissions for the
   * Amazon SNS Topic in the Config Developer Guide.
   */
  snsTopicArn?: string;
  configSnapshotDeliveryProperties?: ConfigSnapshotDeliveryProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryChannelSchema: Schema<DeliveryChannel> = s.object<DeliveryChannel>(
  {
    name: s.optional(s.string()),
    s3BucketName: s.optional(s.string()),
    s3KeyPrefix: s.optional(s.string()),
    s3KmsKeyArn: s.optional(s.string()),
    snsTopicArn: s.optional(s.string()),
    configSnapshotDeliveryProperties: s.optional(s.lazy(() => configSnapshotDeliveryPropertiesSchema)),
    _keysMap: {
      snsTopicArn: "snsTopicARN",
    },
  },
  { additionalProperties: s.json() },
);
