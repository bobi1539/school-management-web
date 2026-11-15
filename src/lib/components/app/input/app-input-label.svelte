<script lang="ts">
  import Input from "#lib/components/ui/input/input.svelte";
  import type { ComponentProps } from "svelte";
  import AppFieldLabel from "../field/app-field-label.svelte";

  type AppInputLabelProps = {
    label: string;
    name: string;
    value?: any;
    errors?: string[];
  } & ComponentProps<typeof Input>;

  let { value = $bindable(), ...props }: AppInputLabelProps = $props();
</script>

<AppFieldLabel label={props.label} errors={props.errors}>
  <Input id={props.name} name={props.name} bind:value autocomplete="off" class="py-5 font-light text-gray-700 border-gray-300 rounded-none focus-visible:ring-app-700 focus-visible:ring-1 focus-visible:border-app-700" />
</AppFieldLabel>
