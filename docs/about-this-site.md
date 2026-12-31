---
title: About this documentation
description: How this site relates to the GitHub README, Wiki, DeepWiki, and the product source.
---
::: tip Languages
This page is also available in [简体中文](/zh-cn/about-this-site) and [日本語](/ja/about-this-site).
:::


# About this documentation

This site is the **canonical, versioned product manual** for **MvvmAIO.Prism.SourceGenerators**. It is maintained in **[Prism.SourceGenerators.Docs](https://github.com/MvvmAIO/Prism.SourceGenerators.Docs)** and published to **GitHub Pages**.

## How this compares to other surfaces

| Surface | Role |
|--------|------|
| **This site** | Curated structure, generator semantics, diagnostics, architecture, build, and contribution paths. Intended to stay **accurate and navigable** as the first stop for authors. |
| **[GitHub README](https://github.com/MvvmAIO/Prism.SourceGenerators/blob/master/README.md)** (and localized READMEs) | Short landing-page overview and copy-paste snippets. **Not** the full manual. |
| **[GitHub Wiki](https://github.com/MvvmAIO/Prism.SourceGenerators/wiki)** ([`wiki/` in the product repo](https://github.com/MvvmAIO/Prism.SourceGenerators/tree/master/wiki)) | Short, topic-oriented notes (Chinese-first). Useful for onboarding threads; **not** a contract for diagnostic text or API guarantees. |
| **[DeepWiki](https://deepwiki.com/MvvmAIO/Prism.SourceGenerators)** | AI-indexed mirror of the repo; useful for exploration, **not** a contract for API or diagnostic text. |
| **Samples repo** | Runnable Avalonia apps; see [Samples](/samples). |

When in doubt, **diagnostic titles and messages** in the **Prism.SourceGenerators** repository (`DiagnosticDescriptors.cs`) remain the **runtime contract** for compiler output; this site documents them in plain language in [Diagnostics reference](/diagnostics/reference).

## Languages

Every documentation page is available in English, Simplified Chinese, and Japanese. Use the language menu to open the same topic in another language. English pages live under `docs/`; localized mirrors live under `docs/zh-cn/` and `docs/ja/` at matching relative paths.

## Contributing to docs

Documentation changes go through **Prism.SourceGenerators.Docs** (Markdown under `docs/`, VitePress config in `.vitepress/`). Product code and generator behaviour live in **Prism.SourceGenerators**; see [Contributing](/contributing).
