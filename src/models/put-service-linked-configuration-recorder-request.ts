import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutServiceLinkedConfigurationRecorderRequest = {
  /**
   * The service principal of the Amazon Web Services service for the service-linked configuration
   * recorder that you want to create.
   */
  servicePrincipal: string;
  /**
   * The tags for a service-linked configuration recorder. Each tag consists of a key and an
   * optional value, both of which you define.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putServiceLinkedConfigurationRecorderRequestSchema: Schema<PutServiceLinkedConfigurationRecorderRequest> =
  s.object<PutServiceLinkedConfigurationRecorderRequest>(
    {
      servicePrincipal: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        servicePrincipal: "ServicePrincipal",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
