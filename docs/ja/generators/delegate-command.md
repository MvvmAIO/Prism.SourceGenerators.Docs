---
title: DelegateCommand
description: メソッドから同期および Task 非同期コマンドを生成。
---
::: tip 言語 / Languages
このページは [English](/generators/delegate-command) と [简体中文](/zh-cn/generators/delegate-command) でもご覧いただけます。
:::


# `[DelegateCommand]`

インスタンスメソッドから **`DelegateCommand`** / **`DelegateCommand<T>`** または **`AsyncDelegateCommand`** / **`AsyncDelegateCommand<T>`** を生成します。

## サポートされる Execute の形（要約）

- **`void`**、0 または 1 パラメータ → **`DelegateCommand`** / **`DelegateCommand<T>`**
- **`Task`**（非ジェネリック）、**`Task<TResult>`**、**`ValueTask`**、**`ValueTask<TResult>`** → **`AsyncDelegateCommand`**（`ValueTask` 系は **`.AsTask()`**；**`Task<TResult>`** は `async` lambda で execute を待機）
- **`CanExecute = nameof(...)`** → bool メソッドまたは互換デリゲート（不正時 **PSG2003**、**PSG2006**）

**`CancellationToken`** と **`ValueTask`** / **`ValueTask<TResult>`** / **`Task<TResult>`** の組み合わせは**非サポート**（**PSG1001**）。

未リリースのジェネレーターでは、オーバーロードごとに一意の `CommandName` を指定します（**PSG1003**）。同期コマンドでは `int?` など null を許容する型を使います（**PSG1005**）。ジェネリックメソッドや `ref`、`out`、`in` パラメーターはサポートされません。`CanExecute` は `Func<bool>` または `Func<T, bool>` に変換できる必要があります。`string` 引数の場合、`object` を受け取るメソッドは使えますが、`Predicate<string>` プロパティは直接渡せません。条件が無効なコマンドは生成されません。

同期コマンドの型パラメーターに null 非許容の値型を指定できる場合、**PSG1006** が警告されます。コマンドは生成されますが、`T = int` の場合は取得時に例外が発生する可能性があります。`where T : class` を指定するか、`where T : struct` の場合は引数を `T?` にしてください。引数の型は生成プロパティと同じ範囲からアクセスできる必要があります。同じビルドで生成される監視対象プロパティも、互換性のある `CanExecute` デリゲートとして使えます。

## 例

```csharp
using System.Threading.Tasks;
using Prism.SourceGenerators;

public partial class MainViewModel : Prism.Mvvm.BindableBase
{
    [DelegateCommand]
    private void Increment() { }

    [DelegateCommand]
    private Task LoadAsync() => Task.CompletedTask;

    [DelegateCommand(CanExecute = nameof(CanSubmit))]
    private void Submit() { }

    private bool CanSubmit() => true;
}
```

## C# 14+ とそれ以前

- **C# 14+**：コマンドプロパティに **`field`** キーワード（別フィールド不要）。
- **C# 8–13** では、コマンドプロパティはバッキングフィールドと `_command ??= ...` を使います。
- **C# 7.3** でバージョン 0.8.1 を使うと、C# 8 が必要な `_command ??= ...` が生成されます。[#117](https://github.com/MvvmAIO/Prism.SourceGenerators/issues/117) の 0.8.2 での修正では、`_command ?? (_command = ...)` でコマンドインスタンスをキャッシュします。

## 関連

- [AsyncDelegateCommand](/ja/generators/async-delegate-command)
- [ObservesProperty](/ja/generators/observes-property)
- [PSG1001、PSG3002](/ja/diagnostics/reference)
