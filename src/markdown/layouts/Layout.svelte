<script lang="ts" module>
    import blockquote from "#/markdown/elements/blockquote.svelte"
    import img from "#/markdown/elements/img.svelte"
    import pre from "#/markdown/elements/pre.svelte"

    export const mdxElements = { blockquote, img, pre }
</script>

<script lang="ts">
    import { setContext, type Snippet } from "svelte"

    let {
        children,
    }: {
        children: Snippet
    } = $props()

    setContext("mdxElements", mdxElements)
</script>

{@render children()}
