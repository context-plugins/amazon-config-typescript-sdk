import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  complianceContributorCountSchema,
  type ComplianceContributorCount,
} from "./compliance-contributor-count.js";
import { complianceTypeSchema, type ComplianceType } from "./compliance-type.js";

export type Compliance = {
  /**
   * Indicates whether an Amazon Web Services resource or Config rule is compliant. A resource is
   * compliant if it complies with all of the Config rules that evaluate it. A resource is
   * noncompliant if it does not comply with one or more of these rules. A rule is compliant if all
   * of the resources that the rule evaluates comply with it. A rule is noncompliant if any of these
   * resources do not comply. Config returns the INSUFFICIENT_DATA value when no evaluation results
   * are available for the Amazon Web Services resource or Config rule. For the Compliance data
   * type, Config supports only COMPLIANT, NON_CO
   */
  complianceType?: ComplianceType;
  complianceContributorCount?: ComplianceContributorCount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const complianceSchema: Schema<Compliance> = s.object<Compliance>(
  {
    complianceType: s.optional(s.lazy(() => complianceTypeSchema)),
    complianceContributorCount: s.optional(s.lazy(() => complianceContributorCountSchema)),
    _keysMap: {
      complianceType: "ComplianceType",
      complianceContributorCount: "ComplianceContributorCount",
    },
  },
  { additionalProperties: s.json() },
);
