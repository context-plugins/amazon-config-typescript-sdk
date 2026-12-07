import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { complianceSchema, type Compliance } from "./compliance.js";

export type ComplianceByResource = {
  /** The type of the Amazon Web Services resource that was evaluated. */
  resourceType?: string;
  /** The ID of the Amazon Web Services resource that was evaluated. */
  resourceId?: string;
  compliance?: Compliance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const complianceByResourceSchema: Schema<ComplianceByResource> = s.object<ComplianceByResource>(
  {
    resourceType: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    compliance: s.optional(s.lazy(() => complianceSchema)),
    _keysMap: {
      resourceType: "ResourceType",
      resourceId: "ResourceId",
      compliance: "Compliance",
    },
  },
  { additionalProperties: s.json() },
);
