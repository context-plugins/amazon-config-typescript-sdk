import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackInputParameterSchema,
  type ConformancePackInputParameter,
} from "./conformance-pack-input-parameter.js";

export type OrganizationConformancePack = {
  /** The name you assign to an organization conformance pack. */
  organizationConformancePackName: string;
  /** Amazon Resource Name (ARN) of organization conformance pack. */
  organizationConformancePackArn: string;
  /**
   * The name of the Amazon S3 bucket where Config stores conformance pack templates. This field is
   * optional.
   */
  deliveryS3Bucket?: string;
  /** Any folder structure you want to add to an Amazon S3 bucket. This field is optional. */
  deliveryS3KeyPrefix?: string;
  /** A list of ConformancePackInputParameter objects. */
  conformancePackInputParameters?: ConformancePackInputParameter[];
  /** A comma-separated list of accounts excluded from organization conformance pack. */
  excludedAccounts?: string[];
  /** Last time when organization conformation pack was updated. */
  lastUpdateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationConformancePackSchema: Schema<OrganizationConformancePack> =
  s.object<OrganizationConformancePack>(
    {
      organizationConformancePackName: s.string(),
      organizationConformancePackArn: s.string(),
      deliveryS3Bucket: s.optional(s.string()),
      deliveryS3KeyPrefix: s.optional(s.string()),
      conformancePackInputParameters: s.optional(s.array(s.lazy(() => conformancePackInputParameterSchema))),
      excludedAccounts: s.optional(s.array(s.string())),
      lastUpdateTime: s.dateTime(),
      _keysMap: {
        organizationConformancePackName: "OrganizationConformancePackName",
        organizationConformancePackArn: "OrganizationConformancePackArn",
        deliveryS3Bucket: "DeliveryS3Bucket",
        deliveryS3KeyPrefix: "DeliveryS3KeyPrefix",
        conformancePackInputParameters: "ConformancePackInputParameters",
        excludedAccounts: "ExcludedAccounts",
        lastUpdateTime: "LastUpdateTime",
      },
    },
    { additionalProperties: s.json() },
  );
