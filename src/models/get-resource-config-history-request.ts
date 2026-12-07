import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chronologicalOrderSchema, type ChronologicalOrder } from "./chronological-order.js";
import {
  resourceTypeVariantTweggiSchema,
  type ResourceTypeVariantTweggi,
} from "./resource-type-variant-tweggi.js";

export type GetResourceConfigHistoryRequest = {
  /** The resource type. */
  resourceType: ResourceTypeVariantTweggi;
  /** The ID of the resource (for example., sg-xxxxxx). */
  resourceId: string;
  /**
   * The chronologically latest time in the time range for which the history requested. If not
   * specified, current time is taken.
   */
  laterTime?: Date;
  /**
   * The chronologically earliest time in the time range for which the history requested. If not
   * specified, the action returns paginated results that contain configuration items that start
   * when the first configuration item was recorded.
   */
  earlierTime?: Date;
  /**
   * The chronological order for configuration items listed. By default, the results are listed in
   * reverse chronological order.
   */
  chronologicalOrder?: ChronologicalOrder;
  /**
   * The maximum number of configuration items returned on each page. The default is 10. You cannot
   * specify a number greater than 100. If you specify 0, Config uses the default.
   */
  limit?: number;
  /**
   * The nextToken string returned on a previous page that you use to get the next page of results
   * in a paginated response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceConfigHistoryRequestSchema: Schema<GetResourceConfigHistoryRequest> =
  s.object<GetResourceConfigHistoryRequest>(
    {
      resourceType: resourceTypeVariantTweggiSchema,
      resourceId: s.string(),
      laterTime: s.optional(s.dateTime()),
      earlierTime: s.optional(s.dateTime()),
      chronologicalOrder: s.optional(s.lazy(() => chronologicalOrderSchema)),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
