<script lang="ts">
    import { x } from "./page.remote";
    let y = $derived(await x());
</script>

<h1>
    {#if y}
        {y}
    {:else}
        We don't have the slug
    {/if}
</h1>
