import { FE_ENDPOINT_ACADEMIC_YEAR } from "#lib/constants/fe-endpoint.ts";
import type { AcademicYearCreateRequest, AcademicYearResponse } from "#lib/services/academic-year/dto.ts";
import { academicYearService } from "#lib/services/academic-year/service.ts";
import { goto } from "$app/navigation";
import type { DateValue } from "@internationalized/date";
import { toast } from "svelte-sonner";
import { get } from "svelte/store";
import { superForm } from "sveltekit-superforms";
import { zodClient } from "sveltekit-superforms/adapters";
import { z } from "zod/v3";
import type { AcademicYearCreateState, AcademicYearGetAllState } from "./types";

export const useAcademicYearGetAll = (): AcademicYearGetAllState => {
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
};

export const useAcademicYearCreate = (): AcademicYearCreateState => {
  let startDate = $state<DateValue>();
  let endDate = $state<DateValue>();
  let loading = $state(false);

  const schema = z.object({
    name: z.string().trim().nonempty("Nama wajib diisi"),
    startDate: z.string().nonempty("Tanggal mulai wajib diisi"),
    endDate: z.string().nonempty("Tanggal berakhir wajib diisi"),
  });

  const initialValue: AcademicYearCreateRequest = {
    name: "",
    startDate: "",
    endDate: "",
  };

  const { form, errors, validateForm } = superForm(initialValue, {
    validators: zodClient(schema),
    validationMethod: "oninput",
  });

  $effect(() => {
    form.update((values) => ({
      ...values,
      startDate: startDate?.toString() ?? "",
      endDate: endDate?.toString() ?? "",
    }));
  });

  const createAcademicYear = async () => {
    const result = await validateForm({ update: true });
    if (!result.valid) return;

    loading = true;
    try {
      const response = await academicYearService.create(get(form));
      toast.success(response.message);
      await goto(FE_ENDPOINT_ACADEMIC_YEAR);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      loading = false;
    }
  };

  return {
    form,
    errors,

    get startDate() {
      return startDate;
    },
    set startDate(value: DateValue | undefined) {
      startDate = value;
    },

    get endDate() {
      return endDate;
    },
    set endDate(value: DateValue | undefined) {
      endDate = value;
    },

    get loading() {
      return loading;
    },

    createAcademicYear,
  };
};
