---
title: BindableValidator
description: 通过 [BindableValidator] 和 [NotifyDataErrorInfo] 生成 INotifyDataErrorInfo 验证支持。
---
::: tip 语言 / Languages
本页另有 [English](/generators/bindable-validator) 和 [日本語](/ja/generators/bindable-validator) 版本。
:::


# `[BindableValidator]` 与验证

::: info 开发版本
下文说明当前源码的行为。本轮新增的诊断与修复尚未发布。
:::

`BindableValidator` 是一个抽象基类，同时实现 **`INotifyPropertyChanged`** 和 **`INotifyDataErrorInfo`**，由 `System.ComponentModel.DataAnnotations` 提供支持。生成器提供两种接入方式。


## 方式 A — 直接继承 `BindableValidator`

继承 `BindableValidator`，在属性上标注 `[ObservableProperty]` + `[NotifyDataErrorInfo]`。生成器会在每个 setter 中自动调用 `ValidateProperty(this.Property, nameof(Property))`。

```csharp
using Prism.SourceGenerators;
using System.ComponentModel.DataAnnotations;

public partial class LoginViewModel : BindableValidator
{
    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Required(ErrorMessage = "用户名不能为空。")]
    [MinLength(2, ErrorMessage = "至少 2 个字符。")]
    private string _username = "";

    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Required(ErrorMessage = "邮箱不能为空。")]
    [EmailAddress(ErrorMessage = "请输入有效的邮箱地址。")]
    private string _email = "";
}
```


## 方式 B — 使用 `[BindableValidator]` 特性

对已有基类（或希望生成器自动接管一切）的类，标注 `[BindableValidator]`：

- 未显式声明基类的普通类通常会继承 `BindableValidator`。显式声明 `: object` 或使用 record class 时，验证逻辑以内联方式生成。
- 若类型**已有基类**，生成器将 `INotifyDataErrorInfo` 和验证辅助成员直接注入 partial，复用层次结构中已有的 `INotifyPropertyChanged`。

类型须为 **`partial`**（**PSG0005**）。非 class 类型（struct、interface 等）会产生 **PSG0006**。

```csharp
using Prism.SourceGenerators;
using System.ComponentModel.DataAnnotations;

[BindableValidator]
public partial class ProfileViewModel
{
    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Required(ErrorMessage = "显示名称不能为空。")]
    [MaxLength(20, ErrorMessage = "最多 20 个字符。")]
    private string _displayName = "";

    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Range(1, 120, ErrorMessage = "年龄必须在 1～120 之间。")]
    public partial int Age { get; set; }
}
```

当类型没有显式基类时，生成器会自动让该 partial 类型继承 `BindableValidator`：

```csharp
// 生成代码（简化展示）
public partial class ProfileViewModel : Prism.SourceGenerators.BindableValidator { }
```

`ValidateProperty`、`HasErrors` 等所有成员均来自 `BindableValidator`，无需手动编写。


## 类级别 `[NotifyDataErrorInfo]`

类级别的标记仅作用于本类声明且有公开 getter 的属性。派生类可以复用生成的验证方法，在派生类或单个属性上另行启用验证。getter 不公开时跳过验证并报告 **PSG5003**。

```csharp
using Prism.SourceGenerators;
using System.ComponentModel.DataAnnotations;

[NotifyDataErrorInfo]
public partial class RegisterViewModel : BindableValidator
{
    [ObservableProperty]
    [Required]
    private string _username = "";

    [ObservableProperty]
    [EmailAddress]
    private string _email = "";
}
```


## 可用方法

`BindableValidator` 提供：

| 方法 | 说明 |
|------|------|
| `ValidateProperty(value, name)` | 验证单个属性，触发 `ErrorsChanged`。 |
| `ValidateAllProperties()` | 一次性验证所有属性。 |
| `ClearErrors(name)` | 清除指定属性的错误。 |
| `ClearAllErrors()` | 清除所有验证错误。 |
| `GetErrors(name)` | 返回当前错误（`IEnumerable`）。 |
| `HasErrors` | 属性或对象级错误存在时为 `true`。 |

每次验证都创建独立的 `ValidationContext`。整体验证先提交全部错误，再触发 `ErrorsChanged`。若订阅者清空错误，外层批次停止发送通知。`GetErrors(null)` 和 `GetErrors("")` 返回所有错误的只读快照。使用 `ClearErrors("")` 可仅清除对象级错误。


## DataAnnotations 转发

在 **partial 属性**声明上的 `[Required]`、`[EmailAddress]`、`[MinLength]` 等 `ValidationAttribute` 派生特性**仅保留在用户声明上**——生成器不会将其重复附加到实现 partial，避免 **CS0579**，同时保持 `Validator` 元数据正确。

对于**字段**目标，未指定目标的 DataAnnotations 特性会被转发到生成属性，使验证器能够读取它们。


## 诊断

| ID | 严重级别 | 触发条件 |
|----|----------|----------|
| **PSG5001** | Warning | 使用了 `[NotifyDataErrorInfo]` 但类型未继承 `BindableValidator` 也未使用 `[BindableValidator]`——验证调用不会被生成。 |


## 相关

- [ObservableProperty](/zh-cn/generators/observable-property)
- [通知与转发](/zh-cn/generators/notifications)
- [诊断参考](/zh-cn/diagnostics/reference)

## 裁剪后的验证

下一版中，继承模式和内联模式都保留运行时类型的公共属性，包括仅在派生类声明的属性。即使没有代码读取标有 `[Required]` 的公共属性，`ValidateAllProperties()` 仍能发现它。使用 `[NotifyDataErrorInfo]` 的生成 setter 也会读取 `[Display]` 来显示错误。

自定义规则如果通过反射访问其他成员，需自行声明保留要求。请对实际发布产物做完整裁剪验证。.NET 8 和 .NET 10 测试覆盖内置验证路径，无法保证任意 NativeAOT 应用都兼容。
