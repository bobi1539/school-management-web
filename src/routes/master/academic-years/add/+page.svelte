<script lang="ts">
  import AppButtonBack from "#lib/components/app/button/app-button-back.svelte";
  import AppButtonSave from "#lib/components/app/button/app-button-save.svelte";
  import AppDatePickerLabel from "#lib/components/app/date-picker/app-date-picker-label.svelte";
  import AppInputLabel from "#lib/components/app/input/app-input-label.svelte";
  import * as Card from "#lib/components/ui/card/index.ts";
  import * as Field from "#lib/components/ui/field/index.ts";
  import { FE_ENDPOINT_ACADEMIC_YEAR } from "#lib/constants/fe-endpoint.ts";
  import { goto } from "$app/navigation";
  import { useAcademicYearCreate } from "../academic-year.svelte";
  import type { AcademicYearCreateState } from "../types";

  const academicYearCreateState: AcademicYearCreateState = useAcademicYearCreate();
  const { form, errors } = academicYearCreateState;

  const handleSave = async (event: SubmitEvent): Promise<void> => {
    event.preventDefault();
    await academicYearCreateState.createAcademicYear();
  };
</script>

<form method="POST" onsubmit={handleSave}>
  <Card.Root class="w-lg">
    <Card.Header>
      <Card.Title>Tambah Tahun Ajaran</Card.Title>
    </Card.Header>
    <Card.Content>
      <Field.Group>
        <AppInputLabel label="Nama" name="name" bind:value={$form.name} errors={$errors.name} />
        <AppDatePickerLabel label="Tanggal Mulai" name="startDate" bind:value={academicYearCreateState.startDate} errors={$errors.startDate} />
        <AppDatePickerLabel label="Tanggal Berakhir" name="endDate" bind:value={academicYearCreateState.endDate} errors={$errors.endDate} />
      </Field.Group>
    </Card.Content>
    <Card.Footer class="justify-between">
      <AppButtonBack onclick={() => goto(FE_ENDPOINT_ACADEMIC_YEAR)} />
      <AppButtonSave loading={academicYearCreateState.loading} />
    </Card.Footer>
  </Card.Root>
</form>
