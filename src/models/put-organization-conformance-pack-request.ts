import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackInputParameterSchema,
  type ConformancePackInputParameter,
} from "./conformance-pack-input-parameter.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutOrganizationConformancePackRequest = {
  /** Name of the organization conformance pack you want to create. */
  organizationConformancePackName: string;
  /**
   * Location of file containing the template body. The uri must point to the conformance pack
   * template (max size: 300 KB). You must have access to read Amazon S3 bucket. In addition, in
   * order to ensure a successful deployment, the template object must not be in an archived storage
   * class if this parameter is passed.
   */
  templateS3Uri?: string;
  /**
   * A string that contains the full conformance pack template body. Structure containing the
   * template body with a minimum length of 1 byte and a maximum length of 51,200 bytes.
   */
  templateBody?: string;
  /**
   * The name of the Amazon S3 bucket where Config stores conformance pack templates. This field is
   * optional. If used, it must be prefixed with awsconfigconforms.
   */
  deliveryS3Bucket?: string;
  /** The prefix for the Amazon S3 bucket. This field is optional. */
  deliveryS3KeyPrefix?: string;
  /** A list of ConformancePackInputParameter objects. */
  conformancePackInputParameters?: ConformancePackInputParameter[];
  /**
   * A list of Amazon Web Services accounts to be excluded from an organization conformance pack
   * while deploying a conformance pack.
   */
  excludedAccounts?: string[];
  /**
   * The tags for the organization conformance pack. Each tag consists of a key and an optional
   * value, both of which you define.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putOrganizationConformancePackRequestSchema: Schema<PutOrganizationConformancePackRequest> =
  s.object<PutOrganizationConformancePackRequest>(
    {
      organizationConformancePackName: s.string(),
      templateS3Uri: s.optional(s.string()),
      templateBody: s.optional(s.string()),
      deliveryS3Bucket: s.optional(s.string()),
      deliveryS3KeyPrefix: s.optional(s.string()),
      conformancePackInputParameters: s.optional(s.array(s.lazy(() => conformancePackInputParameterSchema))),
      excludedAccounts: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        organizationConformancePackName: "OrganizationConformancePackName",
        templateS3Uri: "TemplateS3Uri",
        templateBody: "TemplateBody",
        deliveryS3Bucket: "DeliveryS3Bucket",
        deliveryS3KeyPrefix: "DeliveryS3KeyPrefix",
        conformancePackInputParameters: "ConformancePackInputParameters",
        excludedAccounts: "ExcludedAccounts",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
