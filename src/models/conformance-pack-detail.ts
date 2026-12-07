import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackInputParameterSchema,
  type ConformancePackInputParameter,
} from "./conformance-pack-input-parameter.js";
import {
  templateSsmDocumentDetailsSchema,
  type TemplateSsmDocumentDetails,
} from "./template-ssm-document-details.js";

export type ConformancePackDetail = {
  /** Name of the conformance pack. */
  conformancePackName: string;
  /** Amazon Resource Name (ARN) of the conformance pack. */
  conformancePackArn: string;
  /** ID of the conformance pack. */
  conformancePackId: string;
  /**
   * The name of the Amazon S3 bucket where Config stores conformance pack templates. This field is
   * optional.
   */
  deliveryS3Bucket?: string;
  /** The prefix for the Amazon S3 bucket. This field is optional. */
  deliveryS3KeyPrefix?: string;
  /** A list of ConformancePackInputParameter objects. */
  conformancePackInputParameters?: ConformancePackInputParameter[];
  /** The last time a conformation pack update was requested. */
  lastUpdateRequestedTime?: Date;
  /** The Amazon Web Services service that created the conformance pack. */
  createdBy?: string;
  templateSsmDocumentDetails?: TemplateSsmDocumentDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conformancePackDetailSchema: Schema<ConformancePackDetail> = s.object<ConformancePackDetail>(
  {
    conformancePackName: s.string(),
    conformancePackArn: s.string(),
    conformancePackId: s.string(),
    deliveryS3Bucket: s.optional(s.string()),
    deliveryS3KeyPrefix: s.optional(s.string()),
    conformancePackInputParameters: s.optional(s.array(s.lazy(() => conformancePackInputParameterSchema))),
    lastUpdateRequestedTime: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    templateSsmDocumentDetails: s.optional(s.lazy(() => templateSsmDocumentDetailsSchema)),
    _keysMap: {
      conformancePackName: "ConformancePackName",
      conformancePackArn: "ConformancePackArn",
      conformancePackId: "ConformancePackId",
      deliveryS3Bucket: "DeliveryS3Bucket",
      deliveryS3KeyPrefix: "DeliveryS3KeyPrefix",
      conformancePackInputParameters: "ConformancePackInputParameters",
      lastUpdateRequestedTime: "LastUpdateRequestedTime",
      createdBy: "CreatedBy",
      templateSsmDocumentDetails: "TemplateSSMDocumentDetails",
    },
  },
  { additionalProperties: s.json() },
);
