---
title: 通知与特性转发
description: NotifyPropertyChangedFor、NotifyCanExecuteChangedFor 与 property 目标转发。
---
::: tip 语言 / Languages
本页另有 [English](/generators/notifications) 和 [日本語](/ja/generators/notifications) 版本。
:::


# 通知与转发

::: info 开发版本
下文说明当前源码的行为。本轮新增的诊断与修复尚未发布。
:::

## `[NotifyPropertyChangedFor]`

当所标注的 **`[ObservableProperty]`** 变更时，为额外属性名引发 **`PropertyChanged`**。

```csharp
[ObservableProperty]
[NotifyPropertyChangedFor(nameof(FullName))]
private string _firstName = "";

public string FullName => FirstName + " Smith";
```

每个名称分别使用 `nameof`，例如 `[NotifyPropertyChangedFor(nameof(FullName), nameof(Initials))]`。也可重复标注同一特性。生成器会去重，无效目标会产生 **PSG5006**。

## `[NotifyCanExecuteChangedFor]`

在属性更新后，对命名的命令调用 **`RaiseCanExecuteChanged()`**。名称可指向已有命令成员 **或** 由 **`[DelegateCommand]`** / **`[AsyncDelegateCommand]`** 标注方法生成的命令属性（例如方法 **`Save`** → **`SaveCommand`**）。

手写命令字段或属性必须可读，并提供可访问的 `RaiseCanExecuteChanged()` 方法。查找范围包含继承的命令和方法上的全部显式命令名。无法解析的名称会产生 **PSG2005** 警告并跳过该调用。`SetProperty` 成功后，先通知依赖属性，再按配置校验当前值，最后刷新命令。拒绝写入时会跳过这三步。

## 将特性转发到生成属性上

### 字段目标

可用于属性的特性按原文件中的常量、枚举值和 `typeof` 语义转发。仅支持字段的特性及 `[field:]` 列表始终留在字段。生成器识别显式 `[property:]`，但编译器可能会对字段声明报告 CS0657。无法转发的特性会收到 **PSG5007**。

```csharp
[ObservableProperty]
[System.Text.Json.Serialization.JsonIgnore]
private string _password = "";
```

### Partial 属性目标

partial 属性的定义和实现共享同一份元数据。`JsonIgnore`、`NavigateOnChanged` 及验证特性保留在定义处，生成的实现不会重复添加。

## 相关

- [ObservableProperty](/zh-cn/generators/observable-property)
- [DelegateCommand](/zh-cn/generators/delegate-command)
