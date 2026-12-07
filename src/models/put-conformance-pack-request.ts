import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackInputParameterSchema,
  type ConformancePackInputParameter,
} from "./conformance-pack-input-parameter.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  templateSsmDocumentDetailsSchema,
  type TemplateSsmDocumentDetails,
} from "./template-ssm-document-details.js";

export type PutConformancePackRequest = {
  /** The unique name of the conformance pack you want to deploy. */
  conformancePackName: string;
  /**
   * The location of the file containing the template body (s3://bucketname/prefix). The uri must
   * point to a conformance pack template (max size: 300 KB) that is located in an Amazon S3 bucket
   * in the same Region as the conformance pack. You must have access to read Amazon S3 bucket. In
   * addition, in order to ensure a successful deployment, the template object must not be in an
   * archived storage class if this parameter is passed.
   */
  templateS3Uri?: string;
  /**
   * A string that contains the full conformance pack template body. The structure containing the
   * template body has a minimum length of 1 byte and a maximum length of 51,200 bytes. You can use
   * a YAML template with two resource types: Config rule (AWS::Config::ConfigRule) and remediation
   * action (AWS::Config::RemediationConfiguration).
   */
  templateBody?: string;
  /**
   * The name of the Amazon S3 bucket where Config stores conformance pack templates. This field is
   * optional.
   */
  deliveryS3Bucket?: string;
  /** The prefix for the Amazon S3 bucket. This field is optional. */
  deliveryS3KeyPrefix?: string;
  /** A list of ConformancePackInputParameter objects. */
  conformancePackInputParameters?: ConformancePackInputParameter[];
  templateSsmDocumentDetails?: TemplateSsmDocumentDetails;
  /**
   * The tags for the conformance pack. Each tag consists of a key and an optional value, both of
   * which you define.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putConformancePackRequestSchema: Schema<PutConformancePackRequest> =
  s.object<PutConformancePackRequest>(
    {
      conformancePackName: s.string(),
      templateS3Uri: s.optional(s.string()),
      templateBody: s.optional(s.string()),
      deliveryS3Bucket: s.optional(s.string()),
      deliveryS3KeyPrefix: s.optional(s.string()),
      conformancePackInputParameters: s.optional(s.array(s.lazy(() => conformancePackInputParameterSchema))),
      templateSsmDocumentDetails: s.optional(s.lazy(() => templateSsmDocumentDetailsSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        conformancePackName: "ConformancePackName",
        templateS3Uri: "TemplateS3Uri",
        templateBody: "TemplateBody",
        deliveryS3Bucket: "DeliveryS3Bucket",
        deliveryS3KeyPrefix: "DeliveryS3KeyPrefix",
        conformancePackInputParameters: "ConformancePackInputParameters",
        templateSsmDocumentDetails: "TemplateSSMDocumentDetails",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
