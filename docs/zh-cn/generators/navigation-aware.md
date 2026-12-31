---
title: NavigationAware
description: 生成 Prism INavigationAware 成员与分部钩子。
---

# NavigationAware

在 **partial** 类上应用 **`[NavigationAware]`**，可生成 **`INavigationAware`** 成员以及可选的 **`OnNavigatedToCore`** / **`OnNavigatedFromCore`** 分部钩子。

当编译引用区域 API 时，生成器会运行：

| Prism | 命名空间 |
|-------|-----------|
| **9+** | `Prism.Navigation.Regions` |
| **8** | `Prism.Regions`（来自 **Prism.Wpf**、**Prism.Avalonia** 等平台程序集） |

## 用法

```csharp
using Prism.Mvvm;
using Prism.Navigation.Regions; // Prism 8 中为 Prism.Regions
using Prism.SourceGenerators;

[NavigationAware]
public partial class DashboardViewModel : BindableBase
{
    partial void OnNavigatedToCore(NavigationContext navigationContext)
    {
        // 当视图进入区域时调用。
    }
}
```

生成的 `IsNavigationTarget` 默认返回 `true`。如需禁用复用，可在视图模型中添加 `private partial bool IsNavigationTargetCore(NavigationContext navigationContext) => false;`。仅引用 Prism.Core 9 时生成器实现 `IRegionAware`。

## 生成的成员

- `OnNavigatedTo` → 调用 `OnNavigatedToCore`
- `IsNavigationTarget` → `IsNavigationTargetCore`
- `OnNavigatedFrom` → 调用 `OnNavigatedFromCore`

## `[FromNavigationParameter]`

在 `[ObservableProperty]` 字段或 partial property 上应用 **`[FromNavigationParameter]`**，可在 `OnNavigatedToCore` 调用之前，通过 `TryGetValue<T>` 从 `NavigationContext.Parameters` 读取类型化值并通过属性 setter 赋值。

```csharp
[NavigationAware]
public partial class DashboardViewModel : BindableBase
{
    [FromNavigationParameter("userId")]
    [ObservableProperty]
    private int _userId;

    [FromNavigationParameter]  // key 默认为 "UserName"
    [ObservableProperty]
    private string _userName = string.Empty;
}
```

如果参数不存在，属性会保留当前值。未指定时 key 默认为属性名。

显式 `Key` 优先于构造参数。空字符串或仅含空白的键会产生错误。

## 诊断

| ID | 触发条件 |
|----|----------|
| **PSG0007** | 类不是 `partial` — 使用 **Add partial** 代码修复 |
| **PSG7006** | 特性应用于非字段/属性成员 |
| **PSG7007** | 成员缺少 `[ObservableProperty]` |
| **PSG7008** | key 为空 |
| **PSG7009** | 缺少 Prism 区域 API |
| **PSG7011** | 绑定目标被隐藏、不可访问、为静态成员或仅允许 init。跳过该绑定。 |

## 相关文档

- [NavigateCommand](/zh-cn/generators/navigate-command)
- [容器注册](/zh-cn/generators/container-registration) — `[RegisterForNavigation]`
- [示例](/zh-cn/samples)
