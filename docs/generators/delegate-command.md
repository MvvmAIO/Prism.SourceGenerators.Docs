---
title: DelegateCommand
description: Sync and async Task commands from methods.
---
::: tip Languages
This page is also available in [简体中文](/zh-cn/generators/delegate-command) and [日本語](/ja/generators/delegate-command).
:::


# `[DelegateCommand]`

Generates **`DelegateCommand`** / **`DelegateCommand<T>`** or **`AsyncDelegateCommand`** / **`AsyncDelegateCommand<T>`** from instance methods.

## Supported execute shapes (summary)

- **`void`** with zero or one parameter → **`DelegateCommand`** / **`DelegateCommand<T>`**
- **`Task`** (non-generic), **`Task<TResult>`**, **`ValueTask`**, **`ValueTask<TResult>`** → **`AsyncDelegateCommand`** (`ValueTask` family via **`.AsTask()`**; **`Task<TResult>`** via `async` lambda that awaits execute)
- **`CanExecute = nameof(...)`** → bool method or compatible delegate (**PSG2003**, **PSG2006** when invalid)

**`CancellationToken`** + **`ValueTask`** / **`ValueTask<TResult>`** / **`Task<TResult>`** is **not** supported (**PSG1001**).

In the unreleased generator, give overloaded commands unique `CommandName` values (**PSG1003**). A synchronous command parameter must allow null, for example `int?` instead of `int` (**PSG1005**). Generic methods and `ref`, `out` or `in` parameters are unsupported. `CanExecute` must convert to `Func<bool>` or `Func<T, bool>`. A method accepting `object` works for a `string` parameter. A `Predicate<string>` property does not convert. An invalid guard prevents generation of that command.

**PSG1006** warns when a synchronous command uses a type parameter that might be a non-nullable value type. The generator keeps the command, but reading it with `T = int` may throw. Use `where T : class`, or accept `T?` with `where T : struct`. Parameter types must be accessible wherever the generated property is visible. An observable property generated in the same build can supply a compatible `CanExecute` delegate.

## Example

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

## C# 14+ vs earlier

- **C# 14+**: command properties can use the **`field`** keyword (no separate backing field).
- For **C# 8–13**, command properties use a backing field with `_command ??= ...`.
- On **C# 7.3**, version 0.8.1 emits `_command ??= ...`, which requires C# 8. The 0.8.2 fix for [#117](https://github.com/MvvmAIO/Prism.SourceGenerators/issues/117) uses `_command ?? (_command = ...)` to cache the command instance.

## Related

- [AsyncDelegateCommand](/generators/async-delegate-command)
- [ObservesProperty](/generators/observes-property)
- [PSG1001, PSG3002](/diagnostics/reference)
