<script lang="ts">
    import "#/app.css"
    import type { Snippet } from "svelte"
    import { Toaster } from "svelte-hot-french-toast"
    import { LoadingBar } from "svelte-loading-bar"
    import IconDark from "#/assets/IconDark.svg"
    import IconDarkDev from "#/assets/IconDarkDev.svg"
    import IconLight from "#/assets/IconLight.svg"
    import IconLightDev from "#/assets/IconLightDev.svg"
    import Header from "#/components/Header/Index.svelte"

    let {
        children,
    }: {
        children: Snippet
    } = $props()
</script>

<svelte:head>
    <link
        rel="icon"
        href={import.meta.env.DEV ? IconLightDev : IconLight}
        media="(prefers-color-scheme: dark)"
    />
    <link
        rel="icon"
        href={import.meta.env.DEV ? IconDarkDev : IconDark}
        media="(prefers-color-scheme: light)"
    />
</svelte:head>

<LoadingBar />

<Header />

{@render children()}

<Toaster />
