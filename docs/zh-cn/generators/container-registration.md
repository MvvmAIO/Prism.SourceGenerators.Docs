---
title: 容器注册
description: 发出 IContainerRegistry 注册调用的特性。
---
::: tip 语言 / Languages
本页另有 [English](/generators/container-registration) 和 [日本語](/ja/generators/container-registration) 版本。
:::


# 容器注册

**`ContainerRegistryRegistrationGenerator`** 收集注册类特性，并生成 **`PrismRegistrationExtensions.g.cs`**，其中扩展方法调用与 **Prism 8** 及 **Prism 9+** 兼容的 **`IContainerRegistry`** API。

## 应用中的调用点

在 `RegisterTypes` 所在文件中导入 `Prism.SourceGenerators` 并调用 `registry.RegisterGeneratedTypes()`。宿主引用多个注册模块时，请按程序集显式调用，例如 `Register_ModuleA.RegisterGeneratedTypes(registry)` 和 `Register_ModuleB.RegisterGeneratedTypes(registry)`。名称中的非字母数字字符按十六进制编码，`Sales.UI` 对应 `Register_Sales_002EUI`。

::: info 示例
**[Prism.SourceGenerators.Samples](https://github.com/MvvmAIO/Prism.SourceGenerators.Samples)** 包含 Avalonia + Prism 8/9 的可用注册示例。

:::

## 特性（摘要）

| 特性 | 用途 |
|------|------|
| **`[Register]`**、**`[Register<T>]`** | 一般注册，**`PrismRegistrationLifetime`**（Transient / Scoped / Singleton）。 |
| **`[RegisterSingleton]`**、**`[RegisterSingleton<T>]`** | 单例便捷写法。 |
| **`[RegisterScoped]`**、**`[RegisterScoped<T>]`** | 作用域生命周期。 |
| **`[RegisterTransient]`**、**`[RegisterTransient<T>]`** | 瞬态生命周期。 |
| **`[RegisterForNavigation]`**、**`[RegisterForNavigation<TViewModel>]`** | **`RegisterForNavigation<TView, TViewModel>(name)`**。 |
| **`[RegisterDialog]`**、**`[RegisterDialog<TViewModel>]`** | 带 **`ViewModelType`** 的对话框注册。 |
| **`[RegisterDialogWindow]`** | 对话框窗口注册。 |

常见属性：**`Name`**、**`ServiceType`**、**`IfNotRegistered`**、**`ViewModelType`**（在需要处）。

单例可指定 `ServiceLifetime = PrismRegistrationLifetime.Singleton`。设置了 `Name` 时，`IfNotRegistered` 同时检查服务类型和名称。Prism 8 和 9 的 Scoped 注册均须省略名称。视图默认使用类型短名作为键，同名视图应指定不同名称。`[RegisterDialogWindow]` 省略 `Name` 时注册默认窗口，供 `[ShowDialogCommand]` 使用。

## 生成顺序（确定性）

导航类注册排在**对话框之前**，再按生命周期类注册排序，保证各次构建输出顺序稳定。

## 诊断

| ID | 情形 |
|----|------|
| **PSG4001** | **`ServiceType`** 与实现类型不可赋值。 |
| **PSG4002** | 导航/对话框特性上的 **`ViewModelType`** 无法解析；跳过该注册。 |
| **PSG4003** | 不支持具名 Scoped 注册。 |
| **PSG4004** | 导航视图与对话框共用一组键，窗口使用独立的一组键。每组内键必须唯一。 |
| **PSG4005** | 开放泛型、文件局部类型或不可访问的类型。 |
| **PSG4006** | 对话模型未实现 `IDialogAware` 或窗口未实现 `IDialogWindow`。 |
| **PSG4007** | 缺少 Prism 注册 API。 |
| **PSG4008** | 非泛型导航或对话注册缺少 `ViewModelType`。 |

## 示例（导航）

```csharp
namespace Demo;

public sealed partial class MyVm { }

[Prism.SourceGenerators.RegisterForNavigation(ViewModelType = typeof(Demo.MyVm), Name = "mine")]
public sealed partial class MyView { }
```

会生成 **`RegisterForNavigation<MyView, MyVm>("mine")`** 风格调用（确切形式以产品测试为准）。

## 相关

- [架构总览](/zh-cn/architecture/overview)
- [诊断参考](/zh-cn/diagnostics/reference)

## 增量更新

下一版中，只移动注册位置且保持键与调用不变时，生成器会复用注册模块。重复键诊断 PSG4004 仍跟随编辑定位。重命名或删除注册会更新输出。
