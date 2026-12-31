---
title: Roslyn ターゲットと NuGet
description: Roslyn* プロジェクトが複数ある理由と、アプリが参照すべきパッケージ。
---
::: tip 言語 / Languages
このページは [English](/architecture/roslyn-targeting) と [简体中文](/zh-cn/architecture/roslyn-targeting) でもご覧いただけます。
:::


# Roslyn ターゲットとパッケージ

## なぜ `Prism.SourceGenerators.Roslyn*` が複数あるのか

Roslyn の **公開 API** と **言語機能** はコンパイラのメジャーごとに進みます。製品は **複数のジェネレータアセンブリ** を出荷し、それぞれ特定の Roslyn に対してビルドし、そのリリースラインが期待する **最低コンパイラ** に合う NuGet を届けます。

下表は典型対応です（**フォルダ名は例** — 実際の集合は **`master`** のリポジトリを確認してください）。

| プロジェクトフォルダ | 意図 |
|----------------------|------|
| `Roslyn4001` | Roslyn 4.0.x の古い VS / SDK。 |
| `Roslyn4031` | 4.x 中期。 |
| `Roslyn4120` | 4.12 世代の API。 |
| `Roslyn5000` | Roslyn 5 / 現行 C# フロンティア。 |

**アプリからこれらのプロジェクトを直接参照しません。** **MvvmAIO.Prism.SourceGenerators** パッケージに、その版が宣言する SDK 範囲に合ったプリコンパイル済みジェネレータが含まれます。

## アプリで参照するパッケージ

- **`MvvmAIO.Prism.SourceGenerators`** — アナライザ + ジェネレータ + **MvvmAIO.Prism.Core**（属性）。
- **`MvvmAIO.Prism.Bcl.Commands`** — **Prism.Core 8.1.97** で **`AsyncDelegateCommand`** が必要な場合に任意。[診断リファレンス](/ja/diagnostics/reference) の **PSG3002** と [AsyncDelegateCommand](/ja/generators/async-delegate-command) を参照。

次のリリースでは SDK が互換性のあるアナライザーを 1 つ選びます。Core の明示参照またはプロジェクト参照を優先します。ライブラリは実行時依存関係を維持してください。下流には Core と Annotations が届き、直接参照時のみジェネレーターが動作します。無効化する設定は次のとおりです。

```xml
<PropertyGroup>
  <MvvmAIOPrismSourceGeneratorsImportAnalyzers>false</MvvmAIOPrismSourceGeneratorsImportAnalyzers>
</PropertyGroup>
```

## 次へ

- [アーキテクチャ概要](/ja/architecture/overview)
- [はじめに](/ja/getting-started)
