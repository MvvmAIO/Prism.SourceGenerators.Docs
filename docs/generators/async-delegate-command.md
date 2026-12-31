---
title: AsyncDelegateCommand
description: Advanced async commands — parallel execution, catch, cancel, observes.
---
::: tip Languages
This page is also available in [简体中文](/zh-cn/generators/async-delegate-command) and [日本語](/ja/generators/async-delegate-command).
:::


# `[AsyncDelegateCommand]`

Use `[AsyncDelegateCommand]` to configure a `Task` method. Enable `EnableParallelExecution` only when the work can run concurrently. A trailing `CancellationToken` lets the method respond to cancellation.

`CancelAfterMicroseconds` sets the timeout in microseconds. A `CancellationTokenSourceFactory` names a method or delegate returning a `CancellationToken`. Choose one option per attribute. `Catch` names a visible `void` handler or `Action<TException>` taking one exception. Invalid handlers produce **PSG2001** or **PSG2002** and are omitted. Use `[ObservesProperty]` to refresh `CanExecute`.

Use a synchronous `Catch` method. The generator reports **PSG2002** for an `async void` method because its exceptions cannot be observed through the command task.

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

## Unreleased behavior

**PSG1004** reports an invalid factory, an invalid timeout or both options on one attribute. Generated code uses ticks (100 ns) and truncates smaller fractions. The timer still uses millisecond resolution. Use 0 to 2,147,483,647,000 µs on legacy targets, up to 4,294,967,294,000 µs on targets providing `TimeSpan.FromMicroseconds`, or -1000 for an infinite timeout.

With the updated Prism 8 compatibility package, the command stays busy until the delegate finishes, even when the delegate ignores cancellation. `ICommand.Execute` handles cancellation requested by its own token. Await `ExecuteAsync` to observe cancellation and failures, including exceptions thrown by a registered handler. Prism 9 uses its own runtime implementation.

## Prism 8 vs 9

- **Prism 9+**: **`AsyncDelegateCommand`** ships with Prism.
- **Prism.Core 8.1.97**: install **`MvvmAIO.Prism.Bcl.Commands`** so the symbol exists; otherwise **PSG3002**.

## Related

- [DelegateCommand](/generators/delegate-command)
- [PSG2001–PSG2006, PSG3002](/diagnostics/reference)
