import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TemplateSsmDocumentDetails = {
  /**
   * The name or Amazon Resource Name (ARN) of the SSM document to use to create a conformance pack.
   * If you use the document name, Config checks only your account and Amazon Web Services Region
   * for the SSM document.
   */
  documentName: string;
  /**
   * The version of the SSM document to use to create a conformance pack. By default, Config uses
   * the latest version. This field is optional.
   */
  documentVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateSsmDocumentDetailsSchema: Schema<TemplateSsmDocumentDetails> =
  s.object<TemplateSsmDocumentDetails>(
    {
      documentName: s.string(),
      documentVersion: s.optional(s.string()),
      _keysMap: {
        documentName: "DocumentName",
        documentVersion: "DocumentVersion",
      },
    },
    { additionalProperties: s.json() },
  );
