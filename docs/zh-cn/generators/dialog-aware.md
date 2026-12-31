---
title: DialogAware
description: 生成 Prism IDialogAware 成员与分部钩子。
---

# DialogAware

当对话框契约可用时，在继承 **`BindableBase`** 的 **partial** 类上应用 **`[DialogAware]`**：

| Prism | 命名空间 | `RequestClose` 形式 |
|-------|-----------|----------------------|
| **9+** | `Prism.Dialogs` | `DialogCloseListener` 属性 — 调用 `RequestClose.Invoke(ButtonResult.OK)` |
| **8** | `Prism.Services.Dialogs` | `event Action<IDialogResult>` — 调用 `RequestClose?.Invoke(new DialogResult(...))` |

> **Prism 9 的 `Title` 省略说明：** Prism 9 将 `Title` 移至 view/window 层，`IDialogAware` 不再包含 title 成员。生成器检测到目标契约无 title 成员时会自动省略 `Title`，请在视图或窗口上设置标题。

## 用法（Prism 9）

```csharp
using Prism.Dialogs;
using Prism.Mvvm;
using Prism.SourceGenerators;

[DialogAware]
public partial class ConfirmViewModel : BindableBase
{
    [DelegateCommand]
    private void Ok() => RequestClose.Invoke(ButtonResult.OK);

    partial void OnDialogOpenedCore(IDialogParameters parameters) { }
}
```

## 生成的成员

- 当契约公开标题时生成 `Title`（Prism 8）
- `RequestClose`（事件或 `DialogCloseListener`，取决于 Prism 版本）
- `CanCloseDialog` → `CanCloseDialogCore`（默认 `true`）
- `OnDialogOpened` / `OnDialogClosed` → 分部核心钩子

如需阻止关闭，可添加 `private partial bool CanCloseDialogCore() => false;`。在 Prism 8 中，已有公开的 `Title` 或由可观察字段 `_title` 生成的属性会被复用。若无此属性，`[DialogAware]` 生成的 `Title` 默认值为 `string.Empty`，也可通过特性指定初值。

## `[FromDialogParameter]`

在 `[ObservableProperty]` 字段或 partial property 上应用 **`[FromDialogParameter]`**，可在 `OnDialogOpenedCore` 调用之前，通过 `TryGetValue<T>` 从 `IDialogParameters` 读取类型化值并通过属性 setter 赋值。

```csharp
[DialogAware]
public partial class ConfirmViewModel : BindableBase
{
    [FromDialogParameter("message")]
    [ObservableProperty]
    private string _message = "Default";
}
```

如果参数不存在，属性会保留当前值。未指定时 key 默认为属性名。

显式 `Key` 优先于构造参数。空字符串或仅含空白的键会产生错误。

## 诊断

| ID | 触发条件 |
|----|----------|
| **PSG0008** | 类不是 `partial` |
| **PSG7103** | 特性应用于非字段/属性成员 |
| **PSG7104** | 成员缺少 `[ObservableProperty]` |
| **PSG7105** | key 为空 |
| **PSG7106** | 缺少 Prism 对话框 API |
| **PSG7107** | Prism 8 要求当前类型上的 `Title` 是公开可读的 `string` 实例属性。冲突时停止生成。 |
| **PSG7011** | 绑定目标被隐藏、不可访问、为静态成员或仅允许 init。跳过该绑定。 |

## 相关文档

- [ShowDialogCommand](/zh-cn/generators/show-dialog-command)
- [容器注册](/zh-cn/generators/container-registration) — `[RegisterDialog]`
