---
title: 快速开始
description: 安装 MvvmAIO.Prism.SourceGenerators、使用 partial 类型并验证构建。
---
::: tip 语言 / Languages
本页另有 [English](/getting-started) 和 [日本語](/ja/getting-started) 版本。
:::


# 安装与引用

在基于 **BindableBase**（或兼容基类）的 Prism 应用中添加 NuGet 包。生成器要求处请使用 **partial** 类型。

## 1. 添加包

安装 NuGet 上的 **MvvmAIO.Prism.SourceGenerators**；它会一并携带 Core 特性程序集。

```bash
dotnet add package MvvmAIO.Prism.SourceGenerators
```

## 2. 使用 partial 类型

```csharp
using Prism.Mvvm;
using Prism.SourceGenerators;

public partial class MainViewModel : BindableBase
{
    [ObservableProperty]
    private string _title = "";
}
```

出现 **PSG0001–PSG0005, PSG0007–PSG0009** 时可使用 **MakePartial** 等代码修复。

## 3. Prism 8 与 9

在 **Prism.Core 8.1.97** 上若需 `AsyncDelegateCommand`，可能还要安装 **MvvmAIO.Prism.Bcl.Commands**。**Prism 9** 已内置异步命令。

```bash
dotnet add package MvvmAIO.Prism.Bcl.Commands
```

## 4. 运行示例

克隆 **[Prism.SourceGenerators.Samples](https://github.com/MvvmAIO/Prism.SourceGenerators.Samples)**，然后构建 **`Prism.SourceGenerators.Samples.slnx`**。仓库布局、Validation 示例以及生成器 **本地引用与 NuGet** 的切换说明见 **[示例](/zh-cn/samples)**。

## 环境要求

- **.NET 8 SDK + .NET 10 SDK**
- **Visual Studio 2022 17.13+** / Rider / VS Code with C# Dev Kit（支持 `.slnx`）
- 使用 **`BindableBase`**（或兼容基类）的 Prism 应用

## 推荐包组合

`MvvmAIO.Prism.SourceGenerators` 捆绑了来自 `MvvmAIO.Prism.Core` 的源生成器特性。若使用 Prism.Core **8.1.97** 的异步命令，请手动添加 `MvvmAIO.Prism.Bcl.Commands`。

示例使用已发布的 0.8.2。未发布修复需本地构建。用新构建打包类库时，保留主包依赖，确保 Core 传递到应用。

```xml
<ItemGroup>
  <PackageReference Include="MvvmAIO.Prism.SourceGenerators" Version="0.8.2" />
  <!-- Prism 8.1.97 异步命令支持 -->
  <PackageReference Include="MvvmAIO.Prism.Bcl.Commands" Version="0.8.2" />
</ItemGroup>
```

请将版本号替换为 NuGet 上的最新版本。

## 构建与验证

```bash
dotnet build Prism.SourceGenerators.slnx
dotnet run --project build/_build.csproj -- --target Ci --configuration Release
```

## 常见升级说明

> 稳定 C# 13 下无初始化器的部分属性支持尚未发布。使用 NuGet 0.8.2 时请选择字段模式，或用 C# 14 编译部分属性。

- 本地构建支持 C# 7.3+ 字段。稳定 C# 13 的部分属性请勿写初始化器。带初始化器请使用 C# 14 或支持 `field` 的预览版。
- **C# 14+** 命令生成可直接使用 `field`。
- **`ValueTask` / `ValueTask<T>`** 通过 `.AsTask()` 接入异步命令生成。
- 缺少异步命令符号时会报告 **PSG3002**。
