---
title: ObservesProperty
description: 属性变化时重新求值命令 CanExecute。
---
::: tip 语言 / Languages
本页另有 [English](/generators/observes-property) 和 [日本語](/ja/generators/observes-property) 版本。
:::


# `[ObservesProperty]`

与 **`[DelegateCommand]`** 或 **`[AsyncDelegateCommand]`** 相邻使用。当所列任一属性变化时，生成器接线逻辑以重新求值 **`CanExecute`**（对齐 Prism **`ObservesProperty`** 行为）。

```csharp
using Prism.SourceGenerators;

public partial class FormViewModel : Prism.Mvvm.BindableBase
{
    [ObservableProperty] private bool _isValid;
    [ObservableProperty] private bool _isBusy;

    [DelegateCommand(CanExecute = nameof(CanSubmit))]
    [ObservesProperty(nameof(IsValid), nameof(IsBusy))]
    private void Submit() { }

    private bool CanSubmit() => IsValid && !IsBusy;
}
```

尚未发布的生成器支持多个 `nameof` 实参，包括同次生成的属性。也可以重复标注此特性。每个属性只会被观察一次。找不到或不可读取的属性会触发 **PSG2004**，其他有效订阅仍然保留。

## 相关

- [DelegateCommand](/zh-cn/generators/delegate-command)
- [AsyncDelegateCommand](/zh-cn/generators/async-delegate-command)
