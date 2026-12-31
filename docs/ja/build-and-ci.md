---
title: ビルドと CI
description: ソリューション、Nuke ターゲット、バッジ、テスト成果物。
---

::: tip 言語 / Languages
このページは [English](/build-and-ci) と [简体中文](/zh-cn/build-and-ci) でもご覧いただけます。
:::

# ビルドと CI

## ソリューション

| ファイル | 内容 |
|----------|------|
| **`Prism.SourceGenerators.slnx`** | 製品プロジェクト（ジェネレータ、Core、Bcl）。 |
| **`Prism.SourceGenerators.Full.slnx`** | 製品 + Nuke。ドキュメントは **Prism.SourceGenerators.Docs**（別リポジトリ）。 |
| **`build.slnx`** | ビルドオーケストレーションのみ。 |

## ローカルコマンド（Nuke）

**Prism.SourceGenerators** リポジトリのルートで実行：

```bash
# CI 相当：クリーン、復元、コンパイル、テスト
dotnet run --project build/_build.csproj -- --target Ci --configuration Release

# NuGet パック
dotnet run --project build/_build.csproj -- --target Pack --configuration Release

```

## ドキュメントサイト（本リポジトリ）

| タスク | コマンド |
|--------|----------|
| 開発サーバー | `npm install` の後 `npm run docs:dev` |
| 本番ビルド | `npm run docs:build` |
| プレビュー | `npm run docs:preview` |

ローカル URL：`http://localhost:5173/Prism.SourceGenerators.Docs/`

**GitHub Actions**（`.github/workflows/github-pages.yml`）は PR で `npm ci` と `npm run docs:build` を実行し、**`main`** への push で GitHub Pages にデプロイします。

## CI のシグナル

- README の **`.NET` ワークフローバッジ** は **`master`** の健全性。
- `Tests` バッジは master で最後に成功した実行の集計です。
- ワークフローは **`test-results`**（`.trx`）をアップロード。

## 次へ

- [コントリビュート](/ja/contributing)
- [診断リファレンス](/ja/diagnostics/reference)
