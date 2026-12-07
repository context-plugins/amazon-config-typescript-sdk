import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationItemSchema, type ConfigurationItem } from "./configuration-item.js";

export type GetResourceConfigHistoryResponse = {
  /**
   * An array of ConfigurationItems Objects. Contatins the configuration history for one or more
   * resources.
   */
  configurationItems?: ConfigurationItem[];
  /**
   * The string that you use in a subsequent request to get the next page of results in a paginated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceConfigHistoryResponseSchema: Schema<GetResourceConfigHistoryResponse> =
  s.object<GetResourceConfigHistoryResponse>(
    {
      configurationItems: s.optional(s.array(s.lazy(() => configurationItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
