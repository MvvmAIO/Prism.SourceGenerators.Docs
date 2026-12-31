---
title: AsyncDelegateCommand
description: 高度な非同期コマンド — 並列、Catch、キャンセル、Observes。
---
::: tip 言語 / Languages
このページは [English](/generators/async-delegate-command) と [简体中文](/zh-cn/generators/async-delegate-command) でもご覧いただけます。
:::


# `[AsyncDelegateCommand]`

`[AsyncDelegateCommand]` で `Task` を返すメソッドを構成します。処理を並行して実行できる場合に限り `EnableParallelExecution` を有効にしてください。末尾の `CancellationToken` でキャンセル要求を受け取れます。

`CancelAfterMicroseconds` はマイクロ秒単位のタイムアウトです。`CancellationTokenSourceFactory` には `CancellationToken` を返すメソッドまたはデリゲート名を指定します。属性ごとにどちらか一方を選びます。`Catch` は例外を 1 つ受け取るアクセス可能な `void` メソッドまたは `Action<TException>` です。無効なハンドラーは **PSG2001** または **PSG2002** が報告され、生成対象から外れます。`CanExecute` の更新には `[ObservesProperty]` を使います。

`Catch` には同期メソッドを指定してください。`async void` の例外はコマンドのタスクから監視できないため、**PSG2002** が報告されます。

```csharp
using System;
using System.Threading;
using System.Threading.Tasks;
using Prism.SourceGenerators;

public partial class SaveViewModel
{
    public bool IsReady { get; set; }
    public string LastError { get; private set; } = string.Empty;

    [AsyncDelegateCommand(CanExecute = nameof(CanSave),
        Catch = nameof(HandleError), CancelAfterMicroseconds = 2_000_000)]
    private Task SaveAsync(CancellationToken token) => Task.Delay(100, token);

    private bool CanSave() => IsReady;
    private void HandleError(InvalidOperationException error) => LastError = error.Message;
}
```

## 未リリースの動作

ファクトリや時間が無効な場合、または両方を指定した場合は **PSG1004** が報告されます。生成コードは 100 ナノ秒単位の tick を使い、端数を切り捨てます。タイマーの分解能はミリ秒です。従来のターゲットは 0 から 2,147,483,647,000 マイクロ秒まで、`TimeSpan.FromMicroseconds` のあるターゲットは 4,294,967,294,000 マイクロ秒まで指定できます。-1000 は無期限です。

更新後の Prism 8 互換パッケージは、キャンセルを無視するデリゲートでも処理が完了するまで実行中の状態を維持します。`ICommand.Execute` は自身のトークンによるキャンセルを処理します。キャンセルやハンドラー自身の例外を確認するには `ExecuteAsync` を待機します。Prism 9 はフレームワークの実装を使います。

## Prism 8 と 9

- **Prism 9+**：**`AsyncDelegateCommand`** は Prism に同梱。
- **Prism.Core 8.1.97**：シンボル用に **`MvvmAIO.Prism.Bcl.Commands`** が必要。なければ **PSG3002**。

## 関連

- [DelegateCommand](/ja/generators/delegate-command)
- [PSG2001–PSG2006、PSG3002](/ja/diagnostics/reference)
