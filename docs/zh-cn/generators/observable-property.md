---
title: ObservableProperty
description: 字段与 partial 属性目标、PropertyAccess 与变更钩子。
---
::: tip 语言 / Languages
本页另有 [English](/generators/observable-property) 和 [日本語](/ja/generators/observable-property) 版本。
:::


# `[ObservableProperty]`

::: info 开发版本
下文说明当前源码的行为。本轮新增的诊断与修复尚未发布。
:::

为继承 **`Prism.Mvvm.BindableBase`**（或兼容基类）的类型生成可观察属性。类型（以及属性目标下的属性）必须为 **`partial`**。

## 字段目标

标注 **private 字段**。生成属性默认 **`public`**；用 **`PropertyAccess`** 可调整可见性。

在面向 .NET Framework 4.8 的 C# 7.3 项目中，0.8.1 会从字段生成属性，生成的代码在编译时可能触发 `CS8370`。可在该项目的 `.csproj` 中设置 `<LangVersion>8.0</LangVersion>` 来规避。

在 C# 7.3 下编译 [#117 中的完整示例](https://github.com/MvvmAIO/Prism.SourceGenerators/issues/117) 时，请使用 0.8.2 或更新版本的字段模式。同时设置两种 `PropertyAccess` 参数时，以命名参数为准。

```csharp
using Prism.Mvvm;
using Prism.SourceGenerators;

public partial class MainViewModel : BindableBase
{
    [ObservableProperty]
    private string _title = "Hello";

    [ObservableProperty(PropertyAccess.Internal)]
    private int _count;
}
```

setter 使用 **`EqualityComparer<T>.Default`** 做短路比较，再调用 **`SetProperty`**，从而保留 **`BindableBase`** 语义（含重写）。**`[NotifyPropertyChangedFor]`** 与 **`[NotifyCanExecuteChangedFor]`** 在该路径之后执行。

## C# 13 及更高版本的 partial 属性

> 稳定 C# 13 的无初始化器部分属性支持目前仅在本地未发布版本中提供。使用 NuGet 0.8.2 时请改用字段或 C# 14。

稳定版 C# 13 会生成显式私有字段。要设置初始值，请在构造器中赋值或使用字段模式。直接在 partial 属性上添加初始值需要 C# 14 或支持 `field` 的预览编译器（**PSG5002**）。生成实现保留访问器声明，包括 `init` 和带访问限制的 getter。

```csharp
using Prism.Mvvm;
using Prism.SourceGenerators;

public partial class MainViewModel : BindableBase
{
    [ObservableProperty]
    public partial string Title { get; set; }

    public MainViewModel() => Title = "Hello";
}
```

可见性由属性声明决定；此模式下忽略 **`PropertyAccess`**。

## `OnChanging` / `OnChanged` 钩子

生成器声明你可实现的 **`partial`** 方法（例如 **`OnAgeChanging`**、**`OnAgeChanged`**），在存储更新**前后**调用（精确重载组合见产品 README）。

## 相关

- [通知与转发](/zh-cn/generators/notifications)
- [诊断：PSG0001、PSG0003](/zh-cn/diagnostics/reference)

## 动态属性与成员命名

下一版中，`dynamic` 字段和分部属性保留公开类型。setter 以静态绑定方式写入存储，只有值发生变化时才调用钩子。属性名为 `Name` 时，避免将其他属性或命令命名为 `OnNameChanged` 或 `OnNameChanging`。签名匹配的分部方法和不同签名的方法重载均可使用。
