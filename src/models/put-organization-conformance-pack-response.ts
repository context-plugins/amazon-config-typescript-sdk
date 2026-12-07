import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutOrganizationConformancePackResponse = {
  /** ARN of the organization conformance pack. */
  organizationConformancePackArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putOrganizationConformancePackResponseSchema: Schema<PutOrganizationConformancePackResponse> =
  s.object<PutOrganizationConformancePackResponse>(
    {
      organizationConformancePackArn: s.optional(s.string()),
      _keysMap: {
        organizationConformancePackArn: "OrganizationConformancePackArn",
      },
    },
    { additionalProperties: s.json() },
  );
