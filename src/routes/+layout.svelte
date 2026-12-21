<script lang="ts">
  import favicon from "#lib/assets/favicon.svg";
  import AppSidebar from "#lib/components/app/sidebar/app-sidebar.svelte";
  import * as Sidebar from "#lib/components/ui/sidebar/index.ts";
  import { Toaster } from "#lib/components/ui/sonner/index.ts";
  import type { LayoutProps } from "./$types";
  import "./layout.css";

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<Toaster />

<Sidebar.Provider>
  <AppSidebar />
  <main class="w-full bg-primary-50">
    <div class="h-20 border-b border-primary-100 sticky top-0 z-50 bg-white flex items-center px-10">
      <Sidebar.Trigger class="p-5 rounded-full border border-primary-100 hover:cursor-pointer hover:rounded-full hover:bg-gray-100" />
    </div>
    <div class="px-10 pt-10 pb-20">
      {@render children?.()}
    </div>
  </main>
</Sidebar.Provider>
