---
title: 诊断参考
description: MvvmAIO.Prism.SourceGenerators 的 PSG 诊断 ID、严重级别与修复说明。
---
::: tip 语言 / Languages
本页另有 [English](/diagnostics/reference) 和 [日本語](/ja/diagnostics/reference) 版本。
:::


# 诊断参考

本页包含下一版的变更。消息和定位见 `Prism.SourceGenerators/` 内各生成器与诊断描述符。

::: info 帮助链接
描述符可能指向产品 README 的诊断小节；**本站本页** 推荐作为人工检索索引。

:::

## 新增诊断（未发布）

| ID | Severity | 含义 |
|---|---|---|
| PSG0009 | Error | 外层类型必须为 partial |
| PSG1003 | Error | 命令名无效或冲突（包括通知成员和属性变更钩子） |
| PSG1004 | Error | 超时或取消设置无效 |
| PSG1005 | Error | 同步命令参数不能用非可空值类型 |
| PSG1006 | Warning | 同步命令的无约束泛型参数可能是非可空值类型 |
| PSG4003 | Error | 不支持具名 Scoped 注册 |
| PSG4004 | Error | 导航和对话视图共用键冲突，或窗口键冲突 |
| PSG4005 | Error | 注册类型未封闭或不可访问 |
| PSG4006 | Error | 对话框模型或窗口不满足 Prism 约束 |
| PSG4007 | Error | 缺少 Prism 注册 API |
| PSG4008 | Error | 缺少必填的 ViewModelType |
| PSG5002 | Error | 属性声明或语言版本不受支持 |
| PSG5003 | Warning | 验证要求公开 getter |
| PSG5004 | Error | 通知或验证成员不兼容 |
| PSG5005 | Error | 属性名无效或冲突（包括通知成员和属性变更钩子） |
| PSG5006 | Warning | 依赖属性名无效 |
| PSG5007 | Warning | 特性无法转发 |
| PSG7009 | Error | 缺少 Prism 导航 API |
| PSG7010 | Error | 导航目标路径无效 |
| PSG7011 | Warning | 参数绑定不可见、被遮蔽或不可写 |
| PSG7106 | Error | 缺少 Prism 对话框 API |
| PSG7107 | Error | Prism 8 对话框的 Title 不兼容 |

## PSG0001–PSG0006 — 需要 `partial`

| ID | 严重级别 | Title（英文原文） |
|----|----------|-------------------|
| **PSG0001** | Error | Class with `[ObservableProperty]` members must be partial |
| **PSG0002** | Error | Class with command generation attribute must be partial |
| **PSG0003** | Error | Property with `[ObservableProperty]` must be partial |
| **PSG0004** | Error | Class with `[BindableBase]` must be partial |
| **PSG0005** | Error | Class with `[BindableValidator]` must be partial |
| **PSG0006** | Error | `[BindableValidator]` is only supported on classes |

**代码修复：** **PSG0001–PSG0005, PSG0007–PSG0009** 均可在 IDE 中使用 **MakePartial**（**Ctrl+.** / **Alt+Enter**）；自 v0.4.1 起 Code Fix 扩展覆盖 **PSG0005**。

## PSG1001–PSG1002 — 命令方法签名

| ID | 严重级别 | Title |
|----|----------|-------|
| **PSG1001** | Error | Invalid `[DelegateCommand]` method signature |
| **PSG1002** | Error | Invalid `[AsyncDelegateCommand]` method signature |

详见 [DelegateCommand](/zh-cn/generators/delegate-command) 与 [AsyncDelegateCommand](/zh-cn/generators/async-delegate-command)。

## PSG2001–PSG2006 — 名称、处理程序、签名

| ID | 严重级别 | Title |
|----|----------|-------|
| **PSG2001** | Warning | Catch handler not found |
| **PSG2002** | Warning | Catch handler has incompatible signature |
| **PSG2003** | Warning | CanExecute member not found |
| **PSG2004** | Warning | Observed property not found |
| **PSG2005** | Warning | `[NotifyCanExecuteChangedFor]` command not found |
| **PSG2006** | Warning | CanExecute member has incompatible signature |

## PSG3002 — AsyncDelegateCommand 包

| ID | 严重级别 | Title |
|----|----------|-------|
| **PSG3002** | Error | AsyncDelegateCommand package required for Prism prior to 9.0 |

安装 **`MvvmAIO.Prism.SourceGenerators`**；若在 **Prism.Core 8.1.97** 上，另加 **`MvvmAIO.Prism.Bcl.Commands`**，或升级到 **Prism 9+**。

## PSG4001–PSG4002 — 容器注册

| ID | 严重级别 | Title |
|----|----------|-------|
| **PSG4001** | Warning | ServiceType is not assignable from implementation type |
| **PSG4002** | Warning | ViewModelType could not be resolved |

详见 [容器注册](/zh-cn/generators/container-registration)。

## PSG5001 — 验证

| ID | 严重级别 | Title |
|----|----------|-------|
| **PSG5001** | Warning | `[NotifyDataErrorInfo]` requires `BindableValidator` or `[BindableValidator]` |

`[NotifyDataErrorInfo]` 仅在类型继承自 `BindableValidator` 或使用了 `[BindableValidator]` 属性时才有效。否则生成的 setter 不会调用 `ValidateProperty`。详见 [BindableValidator](/zh-cn/generators/bindable-validator)。

## PSG6001 — partial property 建议

| ID | 严重级别 | Title |
|----|----------|-------|
| **PSG6001** | Info | Use partial property for `[ObservableProperty]` (C# 13+) |

**代码修复：** 当启用 C# 13+ 时，将字段支持的 `[ObservableProperty]` 转换为 partial property。

## PSG0007–PSG0008 — 导航与对话框契约

| ID | 严重级别 | Title |
|----|----------|-------|
| **PSG0007** | Error | Class with `[NavigationAware]` must be partial |
| **PSG0008** | Error | Class with `[DialogAware]` must be partial |

**代码修复：** IDE 中提供 **MakePartial**。

详见 [NavigationAware](/zh-cn/generators/navigation-aware) 和 [DialogAware](/zh-cn/generators/dialog-aware)。

## PSG7001–PSG7005 — 区域导航命令

| ID | 严重级别 | Title |
|----|----------|-------|
| **PSG7001** | Error | IRegionManager member not found |
| **PSG7002** | Error | Region is required for a navigation command or change handler |
| **PSG7003** | Error | Target is required for `[NavigateCommand]` |
| **PSG7004** | Error | `[NavigateOnChanged]` requires `[ObservableProperty]` |
| **PSG7005** | Error | TargetMember is required for `[NavigateOnChanged]` |

参见 [NavigateCommand](/zh-cn/generators/navigate-command)。

## PSG7101–PSG7102 — 对话框服务命令

| ID | 严重级别 | Title |
|----|----------|-------|
| **PSG7101** | Error | IDialogService member not found |
| **PSG7102** | Error | Name is required for `[ShowDialogCommand]` |

参见 [ShowDialogCommand](/zh-cn/generators/show-dialog-command)。

## PSG7006–PSG7008 — `[FromNavigationParameter]`

| ID | 严重级别 | Title |
|----|----------|-------|
| **PSG7006** | Error | `[FromNavigationParameter]` can only be applied to fields or properties |
| **PSG7007** | Warning | `[FromNavigationParameter]` requires `[ObservableProperty]` |
| **PSG7008** | Error | `[FromNavigationParameter]` key cannot be empty |

详见 [NavigationAware](/zh-cn/generators/navigation-aware)。

## PSG7103–PSG7105 — `[FromDialogParameter]`

| ID | 严重级别 | Title |
|----|----------|-------|
| **PSG7103** | Error | `[FromDialogParameter]` can only be applied to fields or properties |
| **PSG7104** | Warning | `[FromDialogParameter]` requires `[ObservableProperty]` |
| **PSG7105** | Error | `[FromDialogParameter]` key cannot be empty |

详见 [DialogAware](/zh-cn/generators/dialog-aware)。

## 下一步

- [源生成器总览](/zh-cn/generators/)
- [贡献指南](/zh-cn/contributing)

## 修复嵌套类型

下一版中，对缺少 `partial` 的类型执行“全部修复”，会在所选文档、项目或解决方案内一并处理同级类型及共享外层类型。不可重复的类特性只应写在一个分部声明上。遇到 CS0579 时请删除重复特性。
