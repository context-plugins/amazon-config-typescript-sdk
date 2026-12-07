import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrganizationConfigRuleTriggerTypeWithoutScheduledNotification = {
  ConfigurationItemChangeNotification: "ConfigurationItemChangeNotification",
  OversizedConfigurationItemChangeNotification: "OversizedConfigurationItemChangeNotification",
} as const;
export type OrganizationConfigRuleTriggerTypeWithoutScheduledNotification =
  | (typeof OrganizationConfigRuleTriggerTypeWithoutScheduledNotification)[keyof typeof OrganizationConfigRuleTriggerTypeWithoutScheduledNotification]
  | (string & {});

export const organizationConfigRuleTriggerTypeWithoutScheduledNotificationSchema: EnumSchema<OrganizationConfigRuleTriggerTypeWithoutScheduledNotification> =
  s.enumOf<OrganizationConfigRuleTriggerTypeWithoutScheduledNotification>(
    OrganizationConfigRuleTriggerTypeWithoutScheduledNotification,
  );
