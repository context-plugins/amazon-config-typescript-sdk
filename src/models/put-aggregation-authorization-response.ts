import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationAuthorizationSchema,
  type AggregationAuthorization,
} from "./aggregation-authorization.js";

export type PutAggregationAuthorizationResponse = {
  aggregationAuthorization?: AggregationAuthorization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAggregationAuthorizationResponseSchema: Schema<PutAggregationAuthorizationResponse> =
  s.object<PutAggregationAuthorizationResponse>(
    {
      aggregationAuthorization: s.optional(s.lazy(() => aggregationAuthorizationSchema)),
      _keysMap: {
        aggregationAuthorization: "AggregationAuthorization",
      },
    },
    { additionalProperties: s.json() },
  );
