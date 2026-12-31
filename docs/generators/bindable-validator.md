---
title: BindableValidator
description: Generate INotifyDataErrorInfo validation support via [BindableValidator] and [NotifyDataErrorInfo].
---
::: tip Languages
This page is also available in [简体中文](/zh-cn/generators/bindable-validator) and [日本語](/ja/generators/bindable-validator).
:::


# `[BindableValidator]` and validation

::: info Development build
The behavior below describes the current source tree. The new diagnostics and fixes are unreleased.
:::

`BindableValidator` is an abstract base class that implements both **`INotifyPropertyChanged`** and **`INotifyDataErrorInfo`**, backed by `System.ComponentModel.DataAnnotations`. The generator can wire it up automatically in two ways.


## Option A — inherit `BindableValidator` directly

Inherit `BindableValidator` and mark properties with `[ObservableProperty]` + `[NotifyDataErrorInfo]`. The generator emits `ValidateProperty(this.Property, nameof(Property))` in each setter.

```csharp
using Prism.SourceGenerators;
using System.ComponentModel.DataAnnotations;

public partial class LoginViewModel : BindableValidator
{
    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Required(ErrorMessage = "Username is required.")]
    [MinLength(2, ErrorMessage = "At least 2 characters.")]
    private string _username = "";

    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress(ErrorMessage = "Enter a valid email address.")]
    private string _email = "";
}
```


## Option B — use `[BindableValidator]` attribute

For classes that already have a base class (or simply want the generator to wire everything up), annotate the partial class with `[BindableValidator]`:

- A regular class with no explicit base normally inherits `BindableValidator`. A class with an explicit `: object` or a record class uses inline validation.
- If the type **already has a base**, the generator emits `INotifyDataErrorInfo` and validation helpers directly into the partial, reusing any existing `INotifyPropertyChanged` from the hierarchy.

The type must be **`partial`** (**PSG0005**). Non-class types (structs, interfaces) produce **PSG0006**.

```csharp
using Prism.SourceGenerators;
using System.ComponentModel.DataAnnotations;

[BindableValidator]
public partial class ProfileViewModel
{
    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Required(ErrorMessage = "Display name is required.")]
    [MaxLength(20, ErrorMessage = "20 characters max.")]
    private string _displayName = "";

    [ObservableProperty]
    [NotifyDataErrorInfo]
    [Range(1, 120, ErrorMessage = "Age must be between 1 and 120.")]
    public partial int Age { get; set; }
}
```

When the class has **no explicit base type**, the generator makes the partial inherit `BindableValidator`:

```csharp
// Generated (simplified)
public partial class ProfileViewModel : Prism.SourceGenerators.BindableValidator { }
```

All `ValidateProperty` calls, `HasErrors`, and other members come from `BindableValidator` automatically.


## Class-level `[NotifyDataErrorInfo]`

A class-level marker applies only to properties with a public getter declared on that class. Derived classes can reuse generated validation helpers but must opt in separately, on the derived class or individual members. **PSG5003** explains when validation is skipped because the getter is inaccessible.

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


## Available methods

`BindableValidator` exposes:

| Method | Description |
|--------|-------------|
| `ValidateProperty(value, name)` | Validate a single property; updates `ErrorsChanged`. |
| `ValidateAllProperties()` | Run validation on every property at once. |
| `ClearErrors(name)` | Clear errors for a specific property. |
| `ClearAllErrors()` | Clear all validation errors. |
| `GetErrors(name)` | Return current errors (`IEnumerable`). |
| `HasErrors` | True for property or object-level errors. |

Each validation uses a fresh `ValidationContext`. A full validation commits all errors before raising `ErrorsChanged`. If a subscriber clears them, the outer batch stops. `GetErrors(null)` and `GetErrors("")` return read-only snapshots of all errors. Use `ClearErrors("")` to clear object-level errors only.


## DataAnnotations forwarding

`[Required]`, `[EmailAddress]`, `[MinLength]` and other `ValidationAttribute`-derived attributes placed on a **partial property** declaration stay on the user's declaration only — the generator does **not** re-emit them on the implementing partial, avoiding **CS0579** while keeping `Validator` metadata correct.

For **field** targets, untargeted DataAnnotations attributes are forwarded to the generated property so the validator can see them.


## Diagnostic

| ID | Severity | Condition |
|----|----------|-----------|
| **PSG5001** | Warning | `[NotifyDataErrorInfo]` used but the type does not inherit `BindableValidator` or use `[BindableValidator]` — validation calls will not be emitted. |


## Related

- [ObservableProperty](/generators/observable-property)
- [Notifications & forwarding](/generators/notifications)
- [Diagnostics reference](/diagnostics/reference)

## Validation after trimming

For the next release, both inherited and inline validators preserve the runtime type’s public properties, including properties declared only by subclasses. This keeps a public `[Required]` property discoverable by `ValidateAllProperties()` even when no code reads it. A generated setter with `[NotifyDataErrorInfo]` also reads `[Display]` when reporting errors.

Custom rules that discover other members through reflection need their own preservation annotations. Test the published app with full trimming. The .NET 8 and .NET 10 tests cover the built-in validation paths and do not certify every NativeAOT application.
