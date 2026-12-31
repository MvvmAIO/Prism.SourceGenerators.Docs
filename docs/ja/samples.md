---
title: サンプル
description: MvvmAIO.Prism.SourceGenerators を使う Avalonia サンプル。
---
::: tip 言語 / Languages
このページは [English](/samples) と [简体中文](/zh-cn/samples) でもご覧いただけます。
:::


# サンプル

実行可能なアプリは **[Prism.SourceGenerators.Samples](https://github.com/MvvmAIO/Prism.SourceGenerators.Samples)** にあります。

| 観点 | メモ |
|------|------|
| **Prism 8** | **`AsyncDelegateCommand`** に **`MvvmAIO.Prism.Bcl.Commands`** が必要な例。 |
| **Prism 9** | 組み込み非同期コマンド。**Navigation / Region / Dialog** ジェネレーターと型付きパラメーターバインドのエンドツーエンドデモ。 |
| **Avalonia** | 完全な UI デモ（Prism 8 / Prism 9）。 |
| **WPF** | 実行可能な最小限の `net8.0-windows` シェル（Windows CI）。 |
| **.NET MAUI** | ヘッドレス ViewModel ライブラリー。`Prism.DryIoc.Maui` に組み込むもので、単体実行アプリではありません。 |
| **Uno / WinUI** | `[NavigationAware]` を含むヘッドレス互換性ライブラリー。 |

リポジトリをクローンし、その中のソリューションを開くと、**ObservableProperty**、**コマンド**、**登録**、**Region ナビゲーション**、**ダイアログ**をエンドツーエンドで追えます。

## リポジトリ構成

- **`Prism.SourceGenerators.Samples.slnx`** — Visual Studio **17.13+** または Rider で開く（`.slnx` 対応が必要）。
- **`Prism.SourceGenerators.Samples.Prism8`** — ターゲット **`net8.0`**、Prism 8。**`AsyncDelegateCommand`** には **`MvvmAIO.Prism.Bcl.Commands`**。
- **`Prism.SourceGenerators.Samples.Prism9`** — ターゲット **`net10.0`**、Prism 9 の組み込み非同期コマンド。**Validation**、Region ナビゲーション、確認ダイアログ、**`[FromNavigationParameter]` / `[FromDialogParameter]`** デモ（`DashboardViewModel`、`ConfirmDialogViewModel`）があります。
- **`Prism.SourceGenerators.Samples.Wpf`** — **`net8.0-windows`** WPF + Prism 9。
- **`Prism.SourceGenerators.Samples.Maui`** — MAUI 統合用の **`net9.0`** ViewModel ライブラリー。
- **`Prism.SourceGenerators.Samples.Uno`** — Uno / WinUI 互換性チェック用の **`net9.0`** ViewModel ライブラリー。

## ビルド

**Prism 9** 用に **.NET 10 SDK**、**`net8.0`** 用に **.NET 8** SDK/ランタイムが必要です。

```bash
git clone https://github.com/MvvmAIO/Prism.SourceGenerators.Samples.git
cd Prism.SourceGenerators.Samples
dotnet build Prism.SourceGenerators.Samples.slnx
```

## ローカルジェネレータと NuGet

**[Prism.SourceGenerators](https://github.com/MvvmAIO/Prism.SourceGenerators)** を**隣接フォルダー**（`../Prism.SourceGenerators`）にクローンすると、**`Directory.Build.props`** によりサンプルは **`MvvmAIO.Prism.SourceGenerators`** NuGet ではなく**プロジェクト参照**に切り替わります（ジェネレータ開発向け）。上書きと詳細はサンプルリポジトリの **`build/README-LocalSourceGenerators.md`**（`UseLocalPrismSourceGenerators`）。

## 次へ

- [はじめに](/ja/getting-started)
- [コンテナ登録](/ja/generators/container-registration)
