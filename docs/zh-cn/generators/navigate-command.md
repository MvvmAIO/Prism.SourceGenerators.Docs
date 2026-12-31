---
title: NavigateCommand
description: 生成调用 IRegionManager.RequestNavigate 的 DelegateCommand 包装器。
---

# NavigateCommand 与 NavigateOnChanged

生成调用 **`IRegionManager.RequestNavigate`** 的 **`DelegateCommand`** 成员。ViewModel 必须有一个生成代码可访问的 `IRegionManager` 字段或属性（通常通过构造函数注入）。生成器**不会**添加构造函数参数。

## NavigateCommand

```csharp
using Prism.Mvvm;
using Prism.Navigation.Regions; // Prism 9+
// using Prism.Regions;         // Prism 8（平台程序集）
using Prism.SourceGenerators;

public partial class ShellViewModel : BindableBase
{
    private readonly IRegionManager _regionManager;

    public ShellViewModel(IRegionManager regionManager) => _regionManager = regionManager;

    [NavigateCommand(Region = "Content", Target = "Dashboard")]
    private void GoDashboard() { }
}
```

生成调用 `_regionManager.RequestNavigate("Content", "Dashboard")` 的 **`GoDashboardCommand`**。

可选特性属性：**`CommandName`**、**`RegionManagerMember`**。

也可使用主构造函数参数。生成的命令直接调用服务，跳过标记方法体。`GoAsync` 生成 `GoCommand`。

## NavigateOnChanged

应用到与 **`[ObservableProperty]`** 相同的字段或 partial property：

```csharp
public record NavigationItem(string Key);

public partial class ShellViewModel
{
    [ObservableProperty]
    [NavigateOnChanged(Region = "Content", TargetMember = nameof(NavigationItem.Key))]
    private NavigationItem? _selectedItem;
}
```

生成 **`OnSelectedItemChanged`**，在属性更改时导航。**`TargetMember`** 会在新值上求值（例如 `Key`）。

将上例放在 `ShellViewModel` 所在文件内。嵌套路径请写 `"Child.Key"`，最终成员应为可读的 `string` 或 `System.Uri`。路径任一处为 null 时跳过导航。钩子在赋值后执行，此后还可能触发属性通知和命令刷新。

## Prism 8 与 Prism 9 区域

| Prism | `INavigationAware` / `IRegionManager` 命名空间 |
|-------|--------------------------------------------------|
| **9+** | `Prism.Navigation.Regions`（`IRegionManager` 位于 **Prism.Core**；`INavigationAware` 也可能来自平台包） |
| **8** | `Prism.Regions`（位于 **Prism.Wpf**、**Prism.Avalonia** 等平台程序集，单独的 **Prism.Core** 不包含） |

导航命令按 `IRegionManager` 的实际类型选择契约。单独引用 Prism.Core 9 即可，不要求全局 using。

## 诊断

| ID | 触发条件 |
|----|----------|
| **PSG7001** | 找不到可访问的 `IRegionManager` 成员 |
| **PSG7002** | `[NavigateCommand]` 缺少 `Region` |
| **PSG7003** | `[NavigateCommand]` 缺少 `Target` |
| **PSG7004** | `[NavigateOnChanged]` 未与 `[ObservableProperty]` 一起使用 |
| **PSG7005** | `[NavigateOnChanged]` 缺少 `TargetMember` |
| **PSG7009** | 缺少区域 API |
| **PSG7010** | 目标路径不可读或结果类型不支持 |
| **PSG1003** | 命令名称无效或冲突 |

## 相关文档

- [NavigationAware](/zh-cn/generators/navigation-aware)
- [容器注册](/zh-cn/generators/container-registration)
