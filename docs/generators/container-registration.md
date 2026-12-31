---
title: Container registration
description: Attributes that emit IContainerRegistry registration calls.
---
::: tip Languages
This page is also available in [简体中文](/zh-cn/generators/container-registration) and [日本語](/ja/generators/container-registration).
:::


# Container registration

**`ContainerRegistryRegistrationGenerator`** collects registration attributes and emits **`PrismRegistrationExtensions.g.cs`** with an extension method that calls **`IContainerRegistry`** APIs compatible with **Prism 8** and **Prism 9+**.

## Call site in your app

Import `Prism.SourceGenerators` and call `registry.RegisterGeneratedTypes()` in `RegisterTypes`. If your host references several registration modules, use the public per-assembly entry points explicitly, e.g. `Register_ModuleA.RegisterGeneratedTypes(registry)` and `Register_ModuleB.RegisterGeneratedTypes(registry)`. Non-alphanumeric characters in the assembly name use hexadecimal escapes (`Sales.UI` becomes `Register_Sales_002EUI`).

::: info Samples
**[Prism.SourceGenerators.Samples](https://github.com/MvvmAIO/Prism.SourceGenerators.Samples)** shows working registration for Avalonia + Prism 8/9.

:::

## Attributes (summary)

| Attribute | Purpose |
|-----------|---------|
| **`[Register]`**, **`[Register<T>]`** | General registration with **`PrismRegistrationLifetime`** (Transient / Scoped / Singleton). |
| **`[RegisterSingleton]`**, **`[RegisterSingleton<T>]`** | Singleton lifetime convenience. |
| **`[RegisterScoped]`**, **`[RegisterScoped<T>]`** | Scoped lifetime. |
| **`[RegisterTransient]`**, **`[RegisterTransient<T>]`** | Transient lifetime. |
| **`[RegisterForNavigation]`**, **`[RegisterForNavigation<TViewModel>]`** | **`RegisterForNavigation<TView, TViewModel>(name)`**. |
| **`[RegisterDialog]`**, **`[RegisterDialog<TViewModel>]`** | Dialog registration with **`ViewModelType`**. |
| **`[RegisterDialogWindow]`** | Dialog window registration. |

Common properties: **`Name`**, **`ServiceType`**, **`IfNotRegistered`**, **`ViewModelType`** (where required).

Use `ServiceLifetime = PrismRegistrationLifetime.Singleton` for a singleton. With `Name` set, `IfNotRegistered` checks both service type and name. Prism 8 and 9 require unnamed scoped registrations. View keys default to the view type name. Set unique names for same-named views. Omit `Name` on `[RegisterDialogWindow]` for the default window used by `[ShowDialogCommand]`.

## Emission order (deterministic)

Navigation registrations are sorted **before** dialogs, then lifetime-based registrations, so output order is stable across builds.

## Diagnostics

| ID | When |
|----|------|
| **PSG4001** | **`ServiceType`** is not assignable from the implementation type. |
| **PSG4002** | **`ViewModelType`** on navigation/dialog attributes could not be resolved; registration is skipped. |
| **PSG4003** | Named scoped registration is unsupported. |
| **PSG4004** | Navigation and dialog views share one set of keys. Dialog windows use a separate set. Each set requires unique keys. |
| **PSG4005** | Open generic, file-local or inaccessible type. |
| **PSG4006** | Missing `IDialogAware` on the dialog model or `IDialogWindow` on the window. |
| **PSG4007** | Missing Prism registration API. |
| **PSG4008** | Missing `ViewModelType` on a non-generic navigation or dialog registration. |

## Example (navigation)

```csharp
namespace Demo;

public sealed partial class MyVm { }

[Prism.SourceGenerators.RegisterForNavigation(ViewModelType = typeof(Demo.MyVm), Name = "mine")]
public sealed partial class MyView { }
```

Emits a **`RegisterForNavigation<MyView, MyVm>("mine")`** style call (see product tests for exact emitted form).

## Related

- [Architecture overview](/architecture/overview)
- [Diagnostics reference](/diagnostics/reference)

## Incremental updates

In the next release, moving a registration without changing its key or call reuses the generated module. Duplicate-key diagnostics (PSG4004) still follow the edited file. Renaming or removing a registration updates the output.
