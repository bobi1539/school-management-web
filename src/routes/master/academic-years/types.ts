import type { AcademicYearResponse } from "#lib/services/academic-year/dto.ts";

export type AcademicYearGetAllState = {
  academicYears: AcademicYearResponse[];
  loading: boolean;
  fetchAcademicYears: () => Promise<void>;
};
