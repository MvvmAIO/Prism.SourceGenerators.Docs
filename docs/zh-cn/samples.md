---
title: 示例
description: 使用 MvvmAIO.Prism.SourceGenerators 的 Avalonia 示例应用。
---
::: tip 语言 / Languages
本页另有 [English](/samples) 和 [日本語](/ja/samples) 版本。
:::


# 示例

可运行应用位于 **[Prism.SourceGenerators.Samples](https://github.com/MvvmAIO/Prism.SourceGenerators.Samples)**。

| 方面 | 说明 |
|------|------|
| **Prism 8** | 演示在需要 **`AsyncDelegateCommand`** 时使用 **`MvvmAIO.Prism.Bcl.Commands`**。 |
| **Prism 9** | 使用 Prism 内置异步命令；包含 **Navigation / Region / Dialog** 生成器以及类型化参数绑定的端到端演示。 |
| **Avalonia** | 完整 UI 演示（Prism 8 / Prism 9）。 |
| **WPF** | 可运行的最小 `net8.0-windows` shell（Windows CI）。 |
| **.NET MAUI** | 无头 ViewModel 库——可接入 `Prism.DryIoc.Maui`，不是独立可运行应用。 |
| **Uno / WinUI** | 带 `[NavigationAware]` 的无头兼容性库，用于兼容性检查。 |

克隆该仓库并在其中打开解决方案，即可端到端调试 **ObservableProperty**、**命令**、**注册**、**区域导航** 与 **对话框**。

## 仓库布局

- **`Prism.SourceGenerators.Samples.slnx`** — 在 Visual Studio **17.13+** 或 Rider 中打开（需支持 `.slnx`）。
- **`Prism.SourceGenerators.Samples.Prism8`** — 目标 **`net8.0`**，Prism 8；需要 **`AsyncDelegateCommand`** 时使用 **`MvvmAIO.Prism.Bcl.Commands`**。
- **`Prism.SourceGenerators.Samples.Prism9`** — 目标 **`net10.0`**，Prism 9 内置异步命令；含 **Validation**、区域导航、确认对话框，以及 **`[FromNavigationParameter]` / `[FromDialogParameter]`** 演示（`DashboardViewModel`、`ConfirmDialogViewModel`）。
- **`Prism.SourceGenerators.Samples.Wpf`** — **`net8.0-windows`** WPF + Prism 9。
- **`Prism.SourceGenerators.Samples.Maui`** — 面向 MAUI 集成的 **`net9.0`** ViewModel 库。
- **`Prism.SourceGenerators.Samples.Uno`** — 面向 Uno / WinUI 兼容性检查的 **`net9.0`** ViewModel 库。

## 构建

需要 **.NET 10 SDK**（Prism 9 项目），并为 **`net8.0`** 准备 **.NET 8** SDK/运行时。

```bash
git clone https://github.com/MvvmAIO/Prism.SourceGenerators.Samples.git
cd Prism.SourceGenerators.Samples
dotnet build Prism.SourceGenerators.Samples.slnx
```

## 本地生成器与 NuGet

若将 **[Prism.SourceGenerators](https://github.com/MvvmAIO/Prism.SourceGenerators)** 克隆为**同级目录**（`../Prism.SourceGenerators`），**`Directory.Build.props`** 会让示例改用**项目引用**而非 **`MvvmAIO.Prism.SourceGenerators`** NuGet 包，便于开发源生成器。覆盖开关与说明见示例仓库 **`build/README-LocalSourceGenerators.md`**（`UseLocalPrismSourceGenerators`）。

## 下一步

- [快速开始](/zh-cn/getting-started)
- [容器注册](/zh-cn/generators/container-registration)
