---
title: コンテナ登録
description: IContainerRegistry 呼び出しを生成する属性。
---
::: tip 言語 / Languages
このページは [English](/generators/container-registration) と [简体中文](/zh-cn/generators/container-registration) でもご覧いただけます。
:::


# コンテナ登録

**`ContainerRegistryRegistrationGenerator`** が登録属性を集め、**`PrismRegistrationExtensions.g.cs`** を生成します。拡張メソッドは **Prism 8** および **Prism 9+** と整合する **`IContainerRegistry`** API を呼びます。

## アプリでの呼び出し

`RegisterTypes` を含むファイルで `Prism.SourceGenerators` をインポートし、`registry.RegisterGeneratedTypes()` を呼びます。複数の登録モジュールを参照する場合は、`Register_ModuleA.RegisterGeneratedTypes(registry)` と `Register_ModuleB.RegisterGeneratedTypes(registry)` のようにアセンブリごとのメソッドを明示します。英数字以外は 16 進数で表します。`Sales.UI` の場合は `Register_Sales_002EUI` です。

::: info サンプル
**[Prism.SourceGenerators.Samples](https://github.com/MvvmAIO/Prism.SourceGenerators.Samples)** に Avalonia + Prism 8/9 の動作例があります。

:::

## 属性（要約）

| 属性 | 目的 |
|------|------|
| **`[Register]`**、**`[Register<T>]`** | 一般登録、**`PrismRegistrationLifetime`**（Transient / Scoped / Singleton）。 |
| **`[RegisterSingleton]`**、**`[RegisterSingleton<T>]`** | シングルトン短縮形。 |
| **`[RegisterScoped]`**、**`[RegisterScoped<T>]`** | スコープ寿命。 |
| **`[RegisterTransient]`**、**`[RegisterTransient<T>]`** | トランジェント寿命。 |
| **`[RegisterForNavigation]`**、**`[RegisterForNavigation<TViewModel>]`** | **`RegisterForNavigation<TView, TViewModel>(name)`**。 |
| **`[RegisterDialog]`**、**`[RegisterDialog<TViewModel>]`** | **`ViewModelType`** 付きダイアログ登録。 |
| **`[RegisterDialogWindow]`** | ダイアログウィンドウ登録。 |

よく使うプロパティ：**`Name`**、**`ServiceType`**、**`IfNotRegistered`**、**`ViewModelType`**（必要な場合）。

シングルトンには `ServiceLifetime = PrismRegistrationLifetime.Singleton` を指定します。`Name` がある場合、`IfNotRegistered` はサービス型と名前を確認します。Prism 8 と 9 では Scoped の登録名を省略してください。ビューの既定キーは型名です。同名のビューには別々の名前を付けてください。`[RegisterDialogWindow]` の `Name` を省略すると `[ShowDialogCommand]` が使用する既定のウィンドウになります。

## 出力順（決定的）

ナビゲーション登録を**ダイアログより先**に並べ、その後寿命ベースの登録を並べ替え、ビルド間で順序を安定させます。

## 診断

| ID | 状況 |
|----|------|
| **PSG4001** | **`ServiceType`** が実装型から代入可能でない。 |
| **PSG4002** | ナビ/ダイアログの **`ViewModelType`** を解決できない。登録をスキップ。 |
| **PSG4003** | 名前付き Scoped 登録は未対応。 |
| **PSG4004** | ナビゲーションビューとダイアログでキーを共有します。ウィンドウには別のキー集合を使用します。各集合内での重複は禁止です。 |
| **PSG4005** | オープンジェネリック型、ファイルローカル型、またはアクセスできない型。 |
| **PSG4006** | ダイアログモデルに `IDialogAware`、またはウィンドウに `IDialogWindow` が未実装。 |
| **PSG4007** | Prism 登録 API が見つからない。 |
| **PSG4008** | 非ジェネリックのナビゲーションまたはダイアログ登録で `ViewModelType` が未指定。 |

## 例（ナビゲーション）

```csharp
namespace Demo;

public sealed partial class MyVm { }

[Prism.SourceGenerators.RegisterForNavigation(ViewModelType = typeof(Demo.MyVm), Name = "mine")]
public sealed partial class MyView { }
```

**`RegisterForNavigation<MyView, MyVm>("mine")`** 形式の呼び出しが生成されます（厳密な形は製品テスト参照）。

## 関連

- [アーキテクチャ概要](/ja/architecture/overview)
- [診断リファレンス](/ja/diagnostics/reference)

## インクリメンタル更新

次のリリースでは、キーと呼び出しを変えずに登録位置だけを移動すると、生成済みのモジュールが再利用されます。重複キーの診断 PSG4004 は編集後の位置を示します。登録を改名または削除すると出力も更新されます。
