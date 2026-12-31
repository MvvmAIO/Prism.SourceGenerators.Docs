---
title: NavigationAware
description: Generate Prism INavigationAware members with partial hooks.
---

# NavigationAware

Apply **`[NavigationAware]`** to a **partial** class to emit **`INavigationAware`** members and optional **`OnNavigatedToCore`** / **`OnNavigatedFromCore`** hooks.

The generator runs when the compilation references a regions API:

| Prism | Namespace |
|-------|-----------|
| **9+** | `Prism.Navigation.Regions` |
| **8** | `Prism.Regions` (from **Prism.Wpf**, **Prism.Avalonia**, etc.) |

## Usage

```csharp
using Prism.Mvvm;
using Prism.Navigation.Regions; // or Prism.Regions on Prism 8
using Prism.SourceGenerators;

[NavigationAware]
public partial class DashboardViewModel : BindableBase
{
    partial void OnNavigatedToCore(NavigationContext navigationContext)
    {
        // Called when the view enters the region.
    }
}
```

The generated `IsNavigationTarget` returns `true` by default. To change the reuse policy, add `private partial bool IsNavigationTargetCore(NavigationContext navigationContext) => false;` to the view model. When only Prism.Core 9 is referenced, the generator implements `IRegionAware`.

## Generated members

- `OnNavigatedTo` → calls `OnNavigatedToCore`
- `IsNavigationTarget` → `IsNavigationTargetCore`
- `OnNavigatedFrom` → calls `OnNavigatedFromCore`

## `[FromNavigationParameter]`

Apply **`[FromNavigationParameter]`** to an `[ObservableProperty]` field or partial property to read a typed value from `NavigationContext.Parameters` via `TryGetValue<T>` and assign it through the property setter before `OnNavigatedToCore` is invoked.

```csharp
[NavigationAware]
public partial class DashboardViewModel : BindableBase
{
    [FromNavigationParameter("userId")]
    [ObservableProperty]
    private int _userId;

    [FromNavigationParameter]  // key defaults to "UserName"
    [ObservableProperty]
    private string _userName = string.Empty;
}
```

If the parameter is absent, the property is left unchanged. The key defaults to the property name when not specified.

An explicit `Key` overrides the constructor argument. Empty and whitespace-only keys are errors.

## Diagnostics

| ID | When |
|----|------|
| **PSG0007** | Class is not `partial` — use the **Add partial** code fix |
| **PSG7006** | Attribute applied to a non-field/property member |
| **PSG7007** | Member lacks `[ObservableProperty]` |
| **PSG7008** | Key is empty |
| **PSG7009** | Missing Prism region API |
| **PSG7011** | Hidden, inaccessible, static or init-only target. This binding is skipped. |

## Related

- [NavigateCommand](/generators/navigate-command)
- [Container registration](/generators/container-registration) — `[RegisterForNavigation]`
- [Samples](/samples)
