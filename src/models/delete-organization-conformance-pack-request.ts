import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteOrganizationConformancePackRequest = {
  /** The name of organization conformance pack that you want to delete. */
  organizationConformancePackName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteOrganizationConformancePackRequestSchema: Schema<DeleteOrganizationConformancePackRequest> =
  s.object<DeleteOrganizationConformancePackRequest>(
    {
      organizationConformancePackName: s.string(),
      _keysMap: {
        organizationConformancePackName: "OrganizationConformancePackName",
      },
    },
    { additionalProperties: s.json() },
  );
