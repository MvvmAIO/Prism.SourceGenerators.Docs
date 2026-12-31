---
title: ShowDialogCommand
description: 生成调用 IDialogService.ShowDialog 的 DelegateCommand。
---

# ShowDialogCommand

用 `[ShowDialogCommand]` 标记方法，会生成调用 `IDialogService.ShowDialog` 的 `DelegateCommand`。ViewModel 必须提供生成代码可访问的 `IDialogService` 实例。在下面的示例中，视图可以绑定 `ConfirmDeleteCommand` 来打开名为 `ConfirmDelete` 的对话框。

```csharp
using Prism.Dialogs; // Prism 9+
// using Prism.Services.Dialogs; // Prism 8
using Prism.Mvvm;
using Prism.SourceGenerators;

public partial class MainViewModel : BindableBase
{
    private readonly IDialogService _dialogService;

    public MainViewModel(IDialogService dialogService) => _dialogService = dialogService;

    [ShowDialogCommand(Name = "ConfirmDelete")]
    private void ConfirmDelete() { }

    partial void OnConfirmDeleteDialogClosed(IDialogResult result)
    {
        // 可选：在对话框关闭后处理结果。
    }
}
```

可用 `CommandName` 指定命令属性名，用 `DialogServiceMember` 指定提供对话框服务的成员。

生成的是同步命令，直接调用服务，不执行标记方法体。`OpenAsync` 生成 `OpenCommand` 以及可选回调 `OnOpenAsyncDialogClosed`。`Name` 和 `CommandName` 均不改变回调名，请为各个标记方法使用不同名称。

## Prism 8 与 Prism 9 的对话框 API

| Prism | 对话框命名空间 | `RequestClose` 成员 |
|-------|----------------|---------------------|
| **9+** | `Prism.Dialogs`（Prism.Core） | `DialogCloseListener` 属性 |
| **8** | `Prism.Services.Dialogs`（平台程序集） | 事件 |

服务可来自可访问的字段、可读属性或主构造函数参数。混合引用两个版本的 API 时，按服务类型选择重载和 `IDialogResult` 命名空间。

## 诊断

| ID | 触发条件 |
|----|----------|
| **PSG7101** | 找不到可访问的 `IDialogService` 成员。 |
| **PSG7102** | `[ShowDialogCommand]` 未指定对话框的 `Name`。 |
| **PSG7106** | 缺少对话 API |
| **PSG1003** | 命令名称无效、命令或回调重名 |

## 相关文档

- [DialogAware](/zh-cn/generators/dialog-aware)
- [容器注册](/zh-cn/generators/container-registration)：用 `[RegisterDialog]` 注册对话框。
