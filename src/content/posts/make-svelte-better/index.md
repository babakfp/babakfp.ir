---
title: Make Svelte better
description: Let's talk about what can be improved in Svelte.
create: 2022/02/28
update: 2023/08/30
---

<script>
	import LogicBlocks from './_LogicBlocks.md'
	import Layouts from './_Layouts.md'
	import ClassProp from './_ClassProp.md'
	import I18n from './_I18n.md'
	import Comments from './_Comments.md'
	import CssScope from './_CssScope.md'
	import A11y from './_A11y.md'
	import Docs from './_Docs.md'
	import DynamicClasses from './_DynamicClasses.md'
	import PortIsAlreadyInUse from './_PortIsAlreadyInUse.md'
	import DynamicHtmlTags from './_DynamicHtmlTags.md'
	import BetterErrorHandling from './_BetterErrorHandling.md'
</script>

<LogicBlocks />
<ClassProp />
<Comments />
<CssScope />
<A11y />
<Layouts />
<DynamicClasses />
<PortIsAlreadyInUse />
<DynamicHtmlTags />
<Docs />
<BetterErrorHandling />
<I18n />

## Dealing with `error.html` in SvelteKit

In SvelteKit, you come across a file named [`error.html`](https://kit.svelte.dev/docs/errors#responses). It's a simple `.html` file where you can't use the cool features of Svelte. You basically start from scratch, needing to manually add all your meta tags and other things. It's not exactly exciting. Duplicating code isn't my thing, and having to update it in two separate spots isn't ideal either.
