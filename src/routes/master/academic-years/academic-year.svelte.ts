import type { AcademicYearResponse } from "#lib/services/academic-year/dto.ts";
import { academicYearService } from "#lib/services/academic-year/service.ts";
import { toast } from "svelte-sonner";
import type { AcademicYearGetAllState } from "./types";

export function useAcademicYearGetAll(): AcademicYearGetAllState {
  let academicYears = $state<AcademicYearResponse[]>([]);
  let loading = $state(false);

  const fetchAcademicYears = async (): Promise<void> => {
    try {
      loading = true;
      academicYears = (await academicYearService.getAll()).data;
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      loading = false;
    }
  };

  return {
    get academicYears(): AcademicYearResponse[] {
      return academicYears;
    },
    get loading(): boolean {
      return loading;
    },
    fetchAcademicYears,
  };
}
