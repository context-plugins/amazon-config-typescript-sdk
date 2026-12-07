import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the type of filter. Currently, only recordingScope is supported. */
export const FilterNameAwsConfigOperationsApi = {
  RecordingScope: "recordingScope",
} as const;
export type FilterNameAwsConfigOperationsApi =
  | (typeof FilterNameAwsConfigOperationsApi)[keyof typeof FilterNameAwsConfigOperationsApi]
  | (string & {});

export const filterNameAwsConfigOperationsApiSchema: EnumSchema<FilterNameAwsConfigOperationsApi> =
  s.enumOf<FilterNameAwsConfigOperationsApi>(FilterNameAwsConfigOperationsApi);
