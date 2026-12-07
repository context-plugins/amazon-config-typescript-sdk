import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeVariantOggfopSchema,
  type ComplianceTypeVariantOggfop,
} from "./compliance-type-variant-oggfop.js";

export type ConformancePackEvaluationFilters = {
  /** Filters the results by Config rule names. */
  configRuleNames?: string[];
  /**
   * Filters the results by compliance. The allowed values are COMPLIANT and NON_COMPLIANT.
   * INSUFFICIENT_DATA is not supported.
   */
  complianceType?: ComplianceTypeVariantOggfop;
  /** Filters the results by the resource type (for example, "AWS::EC2::Instance"). */
  resourceType?: string;
  /**
   * Filters the results by resource IDs. This is valid only when you provide resource type. If
   * there is no resource type, you will see an error.
   */
  resourceIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conformancePackEvaluationFiltersSchema: Schema<ConformancePackEvaluationFilters> =
  s.object<ConformancePackEvaluationFilters>(
    {
      configRuleNames: s.optional(s.array(s.string())),
      complianceType: s.optional(s.lazy(() => complianceTypeVariantOggfopSchema)),
      resourceType: s.optional(s.string()),
      resourceIds: s.optional(s.array(s.string())),
      _keysMap: {
        configRuleNames: "ConfigRuleNames",
        complianceType: "ComplianceType",
        resourceType: "ResourceType",
        resourceIds: "ResourceIds",
      },
    },
    { additionalProperties: s.json() },
  );
