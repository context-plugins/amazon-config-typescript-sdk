import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrganizationConfigRuleTriggerType = {
  ConfigurationItemChangeNotification: "ConfigurationItemChangeNotification",
  OversizedConfigurationItemChangeNotification: "OversizedConfigurationItemChangeNotification",
  ScheduledNotification: "ScheduledNotification",
} as const;
export type OrganizationConfigRuleTriggerType =
  | (typeof OrganizationConfigRuleTriggerType)[keyof typeof OrganizationConfigRuleTriggerType]
  | (string & {});

export const organizationConfigRuleTriggerTypeSchema: EnumSchema<OrganizationConfigRuleTriggerType> =
  s.enumOf<OrganizationConfigRuleTriggerType>(OrganizationConfigRuleTriggerType);
