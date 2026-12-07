import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceTypeVariantOggfopSchema,
  type ComplianceTypeVariantOggfop,
} from "./compliance-type-variant-oggfop.js";

export type ConformancePackComplianceFilters = {
  /** Filters the results by Config rule names. */
  configRuleNames?: string[];
  /**
   * Filters the results by compliance. The allowed values are COMPLIANT and NON_COMPLIANT.
   * INSUFFICIENT_DATA is not supported.
   */
  complianceType?: ComplianceTypeVariantOggfop;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conformancePackComplianceFiltersSchema: Schema<ConformancePackComplianceFilters> =
  s.object<ConformancePackComplianceFilters>(
    {
      configRuleNames: s.optional(s.array(s.string())),
      complianceType: s.optional(s.lazy(() => complianceTypeVariantOggfopSchema)),
      _keysMap: {
        configRuleNames: "ConfigRuleNames",
        complianceType: "ComplianceType",
      },
    },
    { additionalProperties: s.json() },
  );
