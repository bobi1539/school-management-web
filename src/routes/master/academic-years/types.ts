import type { AcademicYearCreateRequest, AcademicYearResponse } from "#lib/services/academic-year/dto.ts";
import type { DateValue } from "@internationalized/date";
import type { SuperFormData, SuperFormErrors } from "sveltekit-superforms/client";

export type AcademicYearGetAllState = {
  academicYears: AcademicYearResponse[];
  loading: boolean;
  fetchAcademicYears: () => Promise<void>;
};

export type AcademicYearCreateState = {
  form: SuperFormData<AcademicYearCreateRequest>;
  errors: SuperFormErrors<AcademicYearCreateRequest>;
  startDate: DateValue | undefined;
  endDate: DateValue | undefined;
  loading: boolean;
  createAcademicYear: () => Promise<void>;
};
