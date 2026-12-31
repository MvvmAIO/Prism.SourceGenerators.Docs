---
title: AsyncDelegateCommand
description: 高级异步命令 — 并行执行、Catch、取消、Observes。
---
::: tip 语言 / Languages
本页另有 [English](/generators/async-delegate-command) 和 [日本語](/ja/generators/async-delegate-command) 版本。
:::


# `[AsyncDelegateCommand]`

`[AsyncDelegateCommand]` 可以为 `Task` 方法配置异步命令。业务操作可以并发执行时再开启 `EnableParallelExecution`。方法末尾的 `CancellationToken` 参数用于响应取消请求。

`CancelAfterMicroseconds` 按微秒设置超时。`CancellationTokenSourceFactory` 指定返回 `CancellationToken` 的方法或委托。每个特性只能选用其中一项。`Catch` 指向可访问的 `void` 方法或 `Action<TException>`，接收一个异常参数。无效处理程序会触发 **PSG2001** 或 **PSG2002**，生成器会略过该处理程序。可使用 `[ObservesProperty]` 刷新 `CanExecute`。

请使用同步的 `Catch` 方法。`async void` 方法抛出的异常无法通过命令任务观察，生成器会报告 **PSG2002**。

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

## 尚未发布的行为

无效工厂、无效时长或同时设置超时与工厂会触发 **PSG1004**。生成代码按 100 纳秒的 tick 表示时长，不足一个 tick 的部分向零截断。计时器仍按毫秒调度。旧目标的有效范围为 0 到 2,147,483,647,000 微秒，提供 `TimeSpan.FromMicroseconds` 的目标上限为 4,294,967,294,000 微秒。-1000 表示无限等待。

更新后的 Prism 8 兼容包会保持忙碌状态，直到委托结束，即使委托忽略了取消请求。`ICommand.Execute` 处理当前令牌请求的取消。等待 `ExecuteAsync` 可观察取消、业务异常和异常处理程序自身的失败。Prism 9 使用框架自带的运行时实现。

## Prism 8 与 9

- **Prism 9+**：**`AsyncDelegateCommand`** 由 Prism 提供。
- **Prism.Core 8.1.97**：需安装 **`MvvmAIO.Prism.Bcl.Commands`** 以解析符号，否则 **PSG3002**。

## 相关

- [DelegateCommand](/zh-cn/generators/delegate-command)
- [PSG2001–PSG2006、PSG3002](/zh-cn/diagnostics/reference)
