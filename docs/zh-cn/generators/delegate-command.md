---
title: DelegateCommand
description: 由方法生成同步与 Task 异步命令。
---
::: tip 语言 / Languages
本页另有 [English](/generators/delegate-command) 和 [日本語](/ja/generators/delegate-command) 版本。
:::


# `[DelegateCommand]`

由实例方法生成 **`DelegateCommand`** / **`DelegateCommand<T>`** 或 **`AsyncDelegateCommand`** / **`AsyncDelegateCommand<T>`**。

## 支持的 Execute 形态（摘要）

- **`void`**，零或一个参数 → **`DelegateCommand`** / **`DelegateCommand<T>`**
- **`Task`**（非泛型）、**`Task<TResult>`**、**`ValueTask`**、**`ValueTask<TResult>`** → **`AsyncDelegateCommand`**（`ValueTask` 族经 **`.AsTask()`**；**`Task<TResult>`** 经 `async` lambda 等待 execute）
- **`CanExecute = nameof(...)`** → bool 方法或兼容委托（无效时 **PSG2003**、**PSG2006**）

**`CancellationToken`** 与 **`ValueTask`** / **`ValueTask<TResult>`** / **`Task<TResult>`** 的组合**不受支持**（**PSG1001**）。

在尚未发布的生成器中，请为重载方法指定唯一的 `CommandName`（**PSG1003**）。同步命令参数必须允许空值，例如使用 `int?`（**PSG1005**）。不支持泛型方法或 `ref`、`out`、`in` 参数。`CanExecute` 必须能转换为 `Func<bool>` 或 `Func<T, bool>`。例如，`string` 参数可用接收 `object` 的方法，不能直接使用 `Predicate<string>` 属性。保护条件无效时不会生成对应命令。

同步命令的类型参数可能替换为不可空值类型时，生成器报告 **PSG1006** 警告并保留命令。若实际传入 `T = int`，读取命令时可能抛出异常。请使用 `where T : class` 约束，或在 `where T : struct` 下接受 `T?` 参数。参数类型必须对所有能访问生成属性的调用方可见。同次构建生成的可观察属性也可以提供兼容的 `CanExecute` 委托。

## 示例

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

## C# 14+ 与更早版本

- **C# 14+**：命令属性可使用 **`field`** 关键字（无需单独后备字段）。
- 在 **C# 8–13** 下，命令属性使用后备字段和 `_command ??= ...`。
- 在 **C# 7.3** 下使用 0.8.1 时，生成的 `_command ??= ...` 语法要求 C# 8。0.8.2 的 [#117 修复](https://github.com/MvvmAIO/Prism.SourceGenerators/issues/117) 使用 `_command ?? (_command = ...)` 缓存命令实例。

## 相关

- [AsyncDelegateCommand](/zh-cn/generators/async-delegate-command)
- [ObservesProperty](/zh-cn/generators/observes-property)
- [PSG1001、PSG3002](/zh-cn/diagnostics/reference)
