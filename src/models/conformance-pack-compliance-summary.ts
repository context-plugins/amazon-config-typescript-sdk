import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conformancePackComplianceStatusSchema,
  type ConformancePackComplianceStatus,
} from "./conformance-pack-compliance-status.js";

export type ConformancePackComplianceSummary = {
  /** The name of the conformance pack name. */
  conformancePackName: string;
  /** The status of the conformance pack. */
  conformancePackComplianceStatus: ConformancePackComplianceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conformancePackComplianceSummarySchema: Schema<ConformancePackComplianceSummary> =
  s.object<ConformancePackComplianceSummary>(
    {
      conformancePackName: s.string(),
      conformancePackComplianceStatus: conformancePackComplianceStatusSchema,
      _keysMap: {
        conformancePackName: "ConformancePackName",
        conformancePackComplianceStatus: "ConformancePackComplianceStatus",
      },
    },
    { additionalProperties: s.json() },
  );
