<script lang="ts">
  import AppButtonAdd from "#lib/components/app/button/app-button-add.svelte";
  import Badge from "#lib/components/ui/badge/badge.svelte";
  import * as Card from "#lib/components/ui/card/index.ts";
  import Spinner from "#lib/components/ui/spinner/spinner.svelte";
  import * as Table from "#lib/components/ui/table/index.ts";
  import { FE_ENDPOINT_ACADEMIC_YEAR } from "#lib/constants/fe-endpoint.ts";
  import { dateTimeUtil } from "#lib/utils/date-time-util.ts";
  import { goto } from "$app/navigation";
  import { CalendarDays } from "@lucide/svelte";
  import { useAcademicYearGetAll } from "./academic-year.svelte";
  import type { AcademicYearGetAllState } from "./types";

  const academicYearGetAllState: AcademicYearGetAllState = useAcademicYearGetAll();

  $effect(() => {
    academicYearGetAllState.fetchAcademicYears();
  });
</script>

<div class="flex flex-col gap-8">
  <div class="flex justify-between items-center">
    <div>
      <h1 class="font-bold text-2xl text-primary-900">Tahun Ajaran</h1>
      <p class="mt-2 text-gray-500">Daftar tahun ajaran yang terdaftar di sistem</p>
    </div>
    <AppButtonAdd onclick={() => goto(`${FE_ENDPOINT_ACADEMIC_YEAR}/add`)} />
  </div>
  <Card.Root class="rounded-xl border border-primary-100">
    <Card.Content class="p-8">
      <div class="rounded-xl border border-primary-100">
        <Table.Root>
          <Table.Header>
            <Table.Row class="border-primary-100 bg-primary-50 hover:bg-primary-50 uppercase">
              <Table.Head class="px-5 py-3.5 text-gray-500 rounded-tl-xl">Nama</Table.Head>
              <Table.Head class="px-5 py-3.5 text-gray-500">Tanggal Mulai</Table.Head>
              <Table.Head class="px-5 py-3.5 text-gray-500">Tanggal Berakhir</Table.Head>
              <Table.Head class="px-5 py-3.5 text-gray-500">Status</Table.Head>
              <Table.Head class="px-5 py-3.5 text-gray-500 rounded-tr-xl">Aksi</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body class="text-gray-600">
            {#if academicYearGetAllState.loading}
              <Table.Row>
                <Table.Cell colspan={5} class="h-32">
                  <div class="flex items-center justify-center">
                    <Spinner class="size-6" />
                  </div>
                </Table.Cell>
              </Table.Row>
            {:else if academicYearGetAllState.academicYears.length === 0}
              <Table.Row>
                <Table.Cell colspan={5} class="h-32">
                  <div class="flex justify-center items-center gap-2">
                    <CalendarDays class="size-6" />
                    <p>Belum ada data tahun ajaran.</p>
                  </div>
                </Table.Cell>
              </Table.Row>
            {:else}
              {#each academicYearGetAllState.academicYears as academicYear (academicYear.id)}
                <Table.Row class="group hover:bg-gray-100">
                  <Table.Cell class="px-5 py-4 group-last:first:rounded-bl-xl">{academicYear.name}</Table.Cell>
                  <Table.Cell class="px-5 py-4">{dateTimeUtil.formatDateLongStyle(academicYear.startDate)}</Table.Cell>
                  <Table.Cell class="px-5 py-4">{dateTimeUtil.formatDateLongStyle(academicYear.endDate)}</Table.Cell>
                  <Table.Cell class="px-5 py-4">
                    <Badge class="{academicYear.status.textColor} {academicYear.status.bgColor}">{academicYear.status.label}</Badge>
                  </Table.Cell>
                  <Table.Cell class="px-5 py-4 group-last:last:rounded-br-xl">Aksi</Table.Cell>
                </Table.Row>
              {/each}
            {/if}
          </Table.Body>
        </Table.Root>
      </div>
    </Card.Content>
  </Card.Root>
</div>
