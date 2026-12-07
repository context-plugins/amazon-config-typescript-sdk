import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupedResourceCount = {
  /**
   * The name of the group that can be region, account ID, or resource type. For example, region1,
   * region2 if the region was chosen as GroupByKey.
   */
  groupName: string;
  /** The number of resources in the group. */
  resourceCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupedResourceCountSchema: Schema<GroupedResourceCount> = s.object<GroupedResourceCount>(
  {
    groupName: s.string(),
    resourceCount: s.int(),
    _keysMap: {
      groupName: "GroupName",
      resourceCount: "ResourceCount",
    },
  },
  { additionalProperties: s.json() },
);
