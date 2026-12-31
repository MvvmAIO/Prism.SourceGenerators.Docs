---
title: ObservableProperty
description: Field and partial-property targets, PropertyAccess, and change hooks.
---
::: tip Languages
This page is also available in [简体中文](/zh-cn/generators/observable-property) and [日本語](/ja/generators/observable-property).
:::


# `[ObservableProperty]`

::: info Development build
The behavior below describes the current source tree. The new diagnostics and fixes are unreleased.
:::

Generates observable properties on types inheriting **`Prism.Mvvm.BindableBase`** (or compatible). The type (and property, for property targets) must be **`partial`**.

## Field target

Annotate a **private field**. The generated property is **`public`** by default; use **`PropertyAccess`** to change visibility.

With version 0.8.1 on .NET Framework 4.8 and C# 7.3, the generator emits the field-backed property. Compilation can fail with `CS8370` in the generated code. Set `<LangVersion>8.0</LangVersion>` in the .NET Framework 4.8 project's `.csproj` to work around the error.

For the [complete example in #117](https://github.com/MvvmAIO/Prism.SourceGenerators/issues/117) on C# 7.3, use the field form with 0.8.2 or later. If both forms of `PropertyAccess` are used, the named argument takes precedence.

```csharp
using Prism.Mvvm;
using Prism.SourceGenerators;

public partial class MainViewModel : BindableBase
{
    [ObservableProperty]
    private string _title = "Hello";

    [ObservableProperty(PropertyAccess.Internal)]
    private int _count;
}
```

The setter uses **`EqualityComparer<T>.Default`** for early-out, then **`SetProperty`** so **`BindableBase`** semantics (including overrides) apply. **`[NotifyPropertyChangedFor]`** and **`[NotifyCanExecuteChangedFor]`** run after that path.

## Partial properties in C# 13 and later

> Stable C# 13 support for uninitialized partial properties requires the unreleased local build. On NuGet 0.8.2 use fields or C# 14.

With stable C# 13 the generator creates an explicit private field. Set an initial value in the constructor or use the field form. An initializer on the partial declaration requires C# 14 or a preview compiler with `field` support (**PSG5002**). The generator preserves the declared accessors, including `init` and restricted getters.

```csharp
using Prism.Mvvm;
using Prism.SourceGenerators;

public partial class MainViewModel : BindableBase
{
    [ObservableProperty]
    public partial string Title { get; set; }

    public MainViewModel() => Title = "Hello";
}
```

Accessibility comes from the property declaration; **`PropertyAccess`** is ignored for this mode.

## `OnChanging` / `OnChanged` hooks

The generator declares **`partial`** methods you can implement—for example **`OnAgeChanging`**, **`OnAgeChanged`**—invoked **before** and **after** the storage update (see product README for exact overload pairs).

## Related

- [Notifications & forwarding](/generators/notifications)
- [Diagnostics: PSG0001, PSG0003](/diagnostics/reference)

## Dynamic properties and member names

For the next release, a `dynamic` field or partial property keeps its public type. The setter uses statically bound storage and calls the change hooks only when the value changes. For a property named `Name`, avoid a property or command called `OnNameChanged` or `OnNameChanging`. A compatible partial method or a method with a different signature is allowed.
