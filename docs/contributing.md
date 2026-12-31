---
title: Contributing
description: How to contribute to generators vs documentation.
---
::: tip Languages
This page is also available in [简体中文](/zh-cn/contributing) and [日本語](/ja/contributing).
:::


# Contributing

## Product (generators, Core, tests)

Follow **[CONTRIBUTING.md](https://github.com/MvvmAIO/Prism.SourceGenerators/blob/master/CONTRIBUTING.md)** in **Prism.SourceGenerators**: issues, branches, tests, and code style expectations.

## Documentation (this site)

- Repository: **[Prism.SourceGenerators.Docs](https://github.com/MvvmAIO/Prism.SourceGenerators.Docs)**
- Content: Markdown under **`docs/`**, navigation in **`.vitepress/config.mts`**, optional theme CSS in **`.vitepress/theme/custom.css`**.
- Build locally with documentation-site commands: `npm ci`, then `npm run docs:build`. Product build and Nuke commands belong to the generator repository, not this docs site.
- Every new documentation page must be added in `docs/`, `docs/zh-cn/`, and `docs/ja/` at matching relative paths.

When you change **diagnostic IDs or user-visible messages**, update **[Diagnostics reference](/diagnostics/reference)** in the same PR as the product change, or immediately after, so this site stays authoritative.

## Next

- [About this site](/about-this-site)
- [Build & CI](/build-and-ci)
