<script lang="ts">
  import Button from "#lib/components/ui/button/button.svelte";
  import { Plus } from "@lucide/svelte";
  import type { ComponentProps } from "svelte";

  type AppButtonAddProps = {} & ComponentProps<typeof Button>;
    
  let { ...props }: AppButtonAddProps = $props();
</script>

<Button {...props} class="px-5.5 h-11 bg-primary-600 text-white rounded-lg border-none hover:bg-primary-700 hover:cursor-pointer transition-all">
  <Plus />
  <span>Tambah</span>
</Button>
