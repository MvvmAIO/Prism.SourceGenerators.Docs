---
title: BindableBase 特性
description: 为未继承 Prism BindableBase 的类型生成 INotifyPropertyChanged。
---
::: tip 语言 / Languages
本页另有 [English](/generators/bindable-base) 和 [日本語](/ja/generators/bindable-base) 版本。
:::


# `[BindableBase]`

::: info 开发版本
下文说明当前源码的行为。本轮新增的诊断与修复尚未发布。
:::

对**不**继承 **`Prism.Mvvm.BindableBase`**（且未通过基类型实现 **INotifyPropertyChanged**）的类，生成器可发出 **`PropertyChanged`**、**`SetProperty<T>`**、**`RaisePropertyChanged`** 与 **`OnPropertyChanged`** 等辅助成员，便于编写 Prism 风格 setter。

```csharp
using Prism.SourceGenerators;

[BindableBase]
public partial class SimpleViewModel
{
    private string _message = "Hello";

    public string Message
    {
        get => _message;
        set => SetProperty(ref _message, value);
    }
}
```

类或 record class 须声明为 `partial`（**PSG0004**）。生成的父类和派生类共享通知事件，也会复用兼容的公开字段式事件。密封类使用私有非虚辅助方法。仅继承通知接口无法提供 `SetProperty` 和事件触发方法，缺少必要方法时请检查 **PSG5004**。

## 相关

- [ObservableProperty](/zh-cn/generators/observable-property)
- [诊断参考](/zh-cn/diagnostics/reference)
