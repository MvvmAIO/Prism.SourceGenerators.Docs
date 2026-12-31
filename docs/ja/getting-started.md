---
title: はじめに
description: MvvmAIO.Prism.SourceGenerators をインストールし、partial 型を使ってビルドを検証します。
---
::: tip 言語 / Languages
このページは [English](/getting-started) と [简体中文](/zh-cn/getting-started) でもご覧いただけます。
:::


# インストールと参照

**BindableBase**（または互換ベース）を使う Prism アプリに NuGet パッケージを追加します。ジェネレーターが必要とする場所では **partial** 型を使用してください。

## 1. パッケージ

NuGet から **MvvmAIO.Prism.SourceGenerators** をインストールします。Core 属性アセンブリはこのパッケージに同梱されます。

```bash
dotnet add package MvvmAIO.Prism.SourceGenerators
```

## 2. partial 型

ジェネレーターが型を拡張できるように **partial** クラスを注釈します。**PSG0001–PSG0005, PSG0007–PSG0009** が表示されたら、利用可能な **MakePartial** コード修正を使用してください。

```csharp
using Prism.Mvvm;
using Prism.SourceGenerators;

public partial class MainViewModel : BindableBase
{
    [ObservableProperty]
    private string _title = "";
}
```

## 3. Prism 8 と 9

**Prism.Core 8.1.97** で `AsyncDelegateCommand` が必要な場合は、**MvvmAIO.Prism.Bcl.Commands** も必要になることがあります。**Prism 9** には非同期コマンドが組み込まれています。

```bash
dotnet add package MvvmAIO.Prism.Bcl.Commands
```

## 4. サンプル

**[Prism.SourceGenerators.Samples](https://github.com/MvvmAIO/Prism.SourceGenerators.Samples)** をクローンし、**`Prism.SourceGenerators.Samples.slnx`** をビルドします。構成、Validation、ジェネレータの **ローカル参照と NuGet** の切り替えは **[サンプル](/ja/samples)** を参照してください。

## 要件

- **.NET 8 SDK + .NET 10 SDK**
- **Visual Studio 2022 17.13+** / Rider / VS Code + C# Dev Kit（`.slnx` サポート）
- **`BindableBase`**（または互換ベース型）を使用する Prism アプリ

## 推奨 `PackageReference`

`MvvmAIO.Prism.SourceGenerators` には `MvvmAIO.Prism.Core` のソースジェネレーター属性が同梱されます。Prism.Core **8.1.97** の非同期コマンドには `MvvmAIO.Prism.Bcl.Commands` を手動で追加してください。

例は公開版 0.8.2 を使います。未公開の変更はローカルでビルドしてください。新しいビルドではライブラリのパッケージ依存関係を維持して、実行時の Core がアプリに届くようにします。

```xml
<ItemGroup>
  <PackageReference Include="MvvmAIO.Prism.SourceGenerators" Version="0.8.2" />
  <!-- Prism 8.1.97 async command support -->
  <PackageReference Include="MvvmAIO.Prism.Bcl.Commands" Version="0.8.2" />
</ItemGroup>
```

バージョンは NuGet の最新に置き換えてください。

## ビルド

```bash
dotnet build Prism.SourceGenerators.slnx
dotnet run --project build/_build.csproj -- --target Ci --configuration Release
```

## アップグレード注意

> 安定版 C# 13 の初期化子なし部分プロパティへの対応は未公開です。NuGet 0.8.2 ではフィールド形式を使うか、C# 14 で部分プロパティをコンパイルしてください。

- ローカル版のフィールドは C# 7.3 以降に対応します。安定版 C# 13 では部分プロパティに初期化子を付けないでください。初期化子は C# 14 または `field` 対応のプレビュー版で使えます。
- C# 14+ の `field` によるコマンド生成
- `ValueTask` は `.AsTask()` 経由
- 不足シンボルは **PSG3002**
