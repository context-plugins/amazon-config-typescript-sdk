import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The configuration item status. Valid values include: OK – The resource configuration has been
 * updated. ResourceDiscovered – The resource was newly discovered. ResourceNotRecorded – The
 * resource was discovered, but its configuration was not recorded since the recorder doesn't record
 * resources of this type. ResourceDeleted – The resource was deleted ResourceDeletedNotRecorded –
 * The resource was deleted, but its configuration was not recorded since the recorder doesn't
 * record resources of this type.
 */
export const ConfigurationItemStatus = {
  Ok: "OK",
  ResourceDiscovered: "ResourceDiscovered",
  ResourceNotRecorded: "ResourceNotRecorded",
  ResourceDeleted: "ResourceDeleted",
  ResourceDeletedNotRecorded: "ResourceDeletedNotRecorded",
} as const;
export type ConfigurationItemStatus =
  | (typeof ConfigurationItemStatus)[keyof typeof ConfigurationItemStatus]
  | (string & {});

export const configurationItemStatusSchema: EnumSchema<ConfigurationItemStatus> =
  s.enumOf<ConfigurationItemStatus>(ConfigurationItemStatus);
