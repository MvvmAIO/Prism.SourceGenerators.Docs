---
title: 导航与对话框——高级契约（RFC）
description: P2/P3 之后对类型化参数与高级 Prism 导航契约的评估。
---

# 导航与对话框——高级契约（RFC）

状态：**部分实现** — P4 已在 **0.8.0** / **0.8.1** 中发布；其余项目延期（见下文）。

## 背景

**0.7.0** 提供：

- `[NavigationAware]` / `[DialogAware]`，支持 Prism 8（`Prism.Regions`、`Prism.Services.Dialogs`）和 Prism 9+（`Prism.Navigation.Regions`、`Prism.Dialogs`）的命名空间解析
- `[NavigateCommand]` / `[NavigateOnChanged]` → `IRegionManager.RequestNavigate`
- `[ShowDialogCommand]` → `IDialogService.ShowDialog`

**0.8.0** / **0.8.1**（P4）提供：

- `[FromNavigationParameter]` / `[FromDialogParameter]` — 在 `[ObservableProperty]` 成员上进行类型化参数绑定
- **PSG7006–PSG7008** / **PSG7103–PSG7105** 诊断
- **0.8.1** — 修复在 partial property（C# 13+）上使用参数特性时的 **CS0579**

示例：**Prism 9** 的 `DashboardViewModel`（`userId` 导航参数）和 `ConfirmDialogViewModel`（`message` 对话框参数）演示了端到端绑定。

## 建议的后续步骤（尚未发布）

| 想法 | 价值 | 风险 / 成本 | 建议 |
|------|-------|-------------|----------------|
| **`IConfirmNavigationRequest`** | 减少“未保存更改”提示的样板代码 | 低–中；平台特定的 UX 仍需手动处理 | **延期**，直到 `[NavigateCommand]` 在示例中的用法得到验证 |
| **`IRegionMemberLifetime`（`KeepAlive`）** | 简单的页面缓存 | 低 | 如果用户提出需求，可作为**小型后续项** |
| **`IJournalAware`** | 后退堆栈集成 | 中；journal API 因平台而异 | **延期** |
| **区域名称常量生成** | 减少字符串拼写错误 | 仅限常量生成时成本较低 | **可选**；避免 XAML/视图发现 |
| **`[DialogAware]` 上的 `CloseDialog` 帮助器** | 缩短 Prism 9 `DialogCloseListener` 的 VM 代码 | 低 | 可结合 `[DialogAware]` 文档/示例**考虑** |

## 明确不在范围内

- IL 织入、运行时容器或 XAML 重写
- 完整导航图 / 状态机生成
- 跨 MAUI 与桌面平台的 `INavigationService` 抽象（与以 Region 为核心的桌面示例差异太大）

## P4 验收（已在 0.8.x 满足）

1. [x] 至少一个示例流程端到端使用类型化参数绑定。
2. [x] 新诊断一致使用 **PSG7xxx** 号段。
3. [x] Prism 8 和 9 的集成测试针对真实的 **Prism.Core** 覆盖每个新特性（并在需要时覆盖平台契约）。
