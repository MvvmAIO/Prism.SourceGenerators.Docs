---
title: コントリビュート
description: ジェネレータと本サイトへの貢献の仕方。
---
::: tip 言語 / Languages
このページは [English](/contributing) と [简体中文](/zh-cn/contributing) でもご覧いただけます。
:::


# コントリビュート

## 製品（ジェネレータ、Core、テスト）

**Prism.SourceGenerators** の **[CONTRIBUTING.md](https://github.com/MvvmAIO/Prism.SourceGenerators/blob/master/CONTRIBUTING.md)** に従ってください（Issue、ブランチ、テスト、スタイル）。

## ドキュメント（本サイト）

- リポジトリ：**[Prism.SourceGenerators.Docs](https://github.com/MvvmAIO/Prism.SourceGenerators.Docs)**
- コンテンツ：**`docs/`** の Markdown、**`.vitepress/config.mts`**、任意の **`.vitepress/theme/custom.css`**。
- ローカルビルドにはドキュメントサイト用コマンドを使います: **`npm ci`**、続いて **`npm run docs:build`**。製品ビルドや Nuke コマンドはジェネレーターリポジトリのものであり、このドキュメントサイト用ではありません。
- 新しいドキュメントページは、同じ相対パスで `docs/`、`docs/zh-cn/`、`docs/ja/` のすべてに追加してください。

**診断 ID やユーザー向けメッセージ** を変えたら、製品 PR と同じか直後に **[診断リファレンス](/ja/diagnostics/reference)** を更新し、本サイトとコンパイラ出力を一致させてください。

## 次へ

- [サイトについて](/ja/about-this-site)
- [ビルドと CI](/ja/build-and-ci)
