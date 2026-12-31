---
layout: home
title: 概要
description: Prism 向けコンパイル時 MVVM — MvvmAIO.Prism.SourceGenerators。

hero:
  name: Prism.SourceGenerators
  text: Prism のコンパイル時 MVVM
  tagline: MvvmAIO.Prism.SourceGenerators は、BindableBase の意味論を保ちながら Observable・コマンド・コンテナ登録のボイラープレートを削減します。
  actions:
    - theme: brand
      text: はじめに
      link: /ja/getting-started
    - theme: alt
      text: ジェネレータ
      link: /ja/generators/
    - theme: alt
      text: 診断
      link: /ja/diagnostics/reference

features:
  - title: 監視可能プロパティ
    details: フィールドと C# 13+ partial property 向けの [ObservableProperty]。OnChanging / OnChanged フックと [NotifyPropertyChangedFor] に対応。
  - title: コマンド
    details: メソッドから [DelegateCommand] と [AsyncDelegateCommand] を生成し、ValueTask もサポート。
  - title: コンテナー登録
    details: "[RegisterForNavigation] や [RegisterSingleton] などの属性から IContainerRegistry 登録コードを生成。"
  - title: 診断
    details: "ジェネレーターが案内できる場所では、PSG 診断にコード修正（例: MakePartial）を提供。"
---

::: tip 正典ドキュメント
**このサイト**がプロジェクトの**権威あるマニュアル**です。GitHub **README**、**GitHub Wiki**、DeepWiki より深い説明と構成はここを優先してください。**[サイトについて](/ja/about-this-site)** で各チャネルの役割を説明しています。
:::

::: info 言語 / Languages
**[English](/)** · **[简体中文](/zh-cn/)** · **[日本語](/ja/)**
:::

## 次に読む

| ページ | 内容 |
|--------|------|
| [はじめに](/ja/getting-started) | インストール、partial、Prism 8/9。 |
| [ジェネレータ概要](/ja/generators/) | トピック別リファレンス（日本語本文）。 |
| [診断リファレンス](/ja/diagnostics/reference) | **PSG** 一覧。 |
| [アーキテクチャ概要](/ja/architecture/overview) | レイアウトと Roslyn マルチターゲット。 |
| [ビルドと CI](/ja/build-and-ci) | slnx、Nuke。 |
| [サンプル](/ja/samples) | **Prism.SourceGenerators.Samples**（Avalonia、Prism 8/9）。 |

## リポジトリ構成

- `Prism.SourceGenerators/` — 共有ジェネレーターロジック（`.shproj` / `.projitems`）。
- `Prism.SourceGenerators.Core/` — アプリが参照し、ジェネレーターが認識する属性。
- `Prism.SourceGenerators.Roslyn*` — NuGet 互換性のための Roslyn バージョン別コンパイルターゲット。
- `Prism.Bcl.Commands/` — Prism 8 `AsyncDelegateCommand` 用のオプション互換パッケージ。
- Avalonia サンプルアプリは別リポジトリ **[Prism.SourceGenerators.Samples](https://github.com/MvvmAIO/Prism.SourceGenerators.Samples)** にあります。

## NuGet パッケージ

| パッケージ | 役割 |
|---------|------|
| [**MvvmAIO.Prism.SourceGenerators**](https://www.nuget.org/packages/MvvmAIO.Prism.SourceGenerators) | コアソースジェネレーター: `ObservableProperty`、コマンド生成、コンテナー登録。 |
| [**MvvmAIO.Prism.Bcl.Commands**](https://www.nuget.org/packages/MvvmAIO.Prism.Bcl.Commands) | Prism 8 `AsyncDelegateCommand` シナリオ向け互換パッケージ。 |

![NuGet downloads](https://img.shields.io/nuget/dt/MvvmAIO.Prism.SourceGenerators?logo=nuget)
![NuGet downloads BCL](https://img.shields.io/nuget/dt/MvvmAIO.Prism.Bcl.Commands?logo=nuget)

## その他（非正典）

- **[GitHub リポジトリ](https://github.com/MvvmAIO/Prism.SourceGenerators)** — Issue、PR、CI。
- **[DeepWiki](https://deepwiki.com/MvvmAIO/Prism.SourceGenerators)** — 探索用アウトライン。本サイトより古い、または異なる場合があります。
