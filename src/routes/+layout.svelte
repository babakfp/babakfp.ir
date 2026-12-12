<script lang="ts">
    import "#/app.css"
    import type { Snippet } from "svelte"
    import { Toaster } from "svelte-hot-french-toast"
    import { LoadingBar } from "svelte-loading-bar"
    import Header from "#/components/Header/Index.svelte"
    import iconDarkDev from "#/assets/icon-dark-dev.svg"
    import iconDark from "#/assets/icon-dark.svg"
    import iconLightDev from "#/assets/icon-light-dev.svg"
    import iconLight from "#/assets/icon-light.svg"

    let {
        children,
    }: {
        children: Snippet
    } = $props()
</script>

<svelte:head>
    <link
        rel="icon"
        href={import.meta.env.DEV ? iconLightDev : iconLight}
        media="(prefers-color-scheme: dark)"
    />
    <link
        rel="icon"
        href={import.meta.env.DEV ? iconDarkDev : iconDark}
        media="(prefers-color-scheme: light)"
    />
</svelte:head>

<LoadingBar />

<Header />

{@render children()}

<Toaster />
