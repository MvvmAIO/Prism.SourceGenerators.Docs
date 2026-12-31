---
title: ObservableProperty
description: フィールドと partial プロパティターゲット、PropertyAccess、変更フック。
---
::: tip 言語 / Languages
このページは [English](/generators/observable-property) と [简体中文](/zh-cn/generators/observable-property) でもご覧いただけます。
:::


# `[ObservableProperty]`

::: info 開発版
以下は現在のソースツリーの動作です。今回追加された診断と修正は未リリースです。
:::

**`Prism.Mvvm.BindableBase`**（または互換基底）を継承する型に observable プロパティを生成します。型（プロパティターゲットの場合はそのプロパティも）**`partial`** が必要です。

## フィールドターゲット

**private フィールド**に付与。生成プロパティは既定で **`public`**。**`PropertyAccess`** で可視性を変更できます。

バージョン 0.8.1 では、.NET Framework 4.8 を対象とする C# 7.3 プロジェクトでもフィールドからプロパティが生成されます。生成コードのコンパイル時に `CS8370` が発生する場合は、そのプロジェクトの `.csproj` に `<LangVersion>8.0</LangVersion>` を設定すると回避できます。

C# 7.3 で [#117 の例](https://github.com/MvvmAIO/Prism.SourceGenerators/issues/117) をビルドするには、0.8.2 以降のフィールド形式を使用します。`PropertyAccess` を両方の形式で指定した場合は名前付き引数が優先されます。

```csharp
using Prism.Mvvm;
using Prism.SourceGenerators;

public partial class MainViewModel : BindableBase
{
    [ObservableProperty]
    private string _title = "Hello";

    [ObservableProperty(PropertyAccess.Internal)]
    private int _count;
}
```

setter は **`EqualityComparer<T>.Default`** で早期リターンし、続けて **`SetProperty`** を呼びます（**`BindableBase`** の意味論・オーバーライドを維持）。**`[NotifyPropertyChangedFor]`** と **`[NotifyCanExecuteChangedFor]`** はその後に実行されます。

## C# 13 以降の partial プロパティ

> 安定版 C# 13 で初期化子なしの部分プロパティを使うには未公開のローカルビルドが必要です。NuGet 0.8.2 ではフィールド形式または C# 14 を使用してください。

安定版の C# 13 では、明示的な private フィールドが生成されます。初期値はコンストラクターで設定するか、フィールド形式を使用します。partial プロパティの初期化子には C# 14 または `field` をサポートするプレビューコンパイラが必要です（**PSG5002**）。`init` やアクセス制限付きの getter も保持されます。

```csharp
using Prism.Mvvm;
using Prism.SourceGenerators;

public partial class MainViewModel : BindableBase
{
    [ObservableProperty]
    public partial string Title { get; set; }

    public MainViewModel() => Title = "Hello";
}
```

可視性はプロパティ宣言に従います。このモードでは **`PropertyAccess`** は無視されます。

## `OnChanging` / `OnChanged` フック

実装可能な **`partial`** メソッド（例：**`OnAgeChanging`**、**`OnAgeChanged`**）を宣言し、ストレージ更新の**前後**で呼び出します（正確なオーバーロードの組は製品 README を参照）。

## 関連

- [通知と転送](/ja/generators/notifications)
- [診断：PSG0001、PSG0003](/ja/diagnostics/reference)

## 動的プロパティとメンバー名

次のリリースでは、`dynamic` フィールドや部分プロパティの公開型を維持します。セッターは静的バインドで値を格納し、値が変わった場合だけフックを呼び出します。`Name` プロパティを使うときは、ほかのプロパティやコマンドに `OnNameChanged` や `OnNameChanging` という名前を付けないでください。対応する部分メソッドやシグネチャの異なるオーバーロードは使用できます。
