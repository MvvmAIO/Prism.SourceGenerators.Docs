---
title: ObservesProperty
description: Re-evaluate command CanExecute when properties change.
---
::: tip Languages
This page is also available in [简体中文](/zh-cn/generators/observes-property) and [日本語](/ja/generators/observes-property).
:::


# `[ObservesProperty]`

Apply next to **`[DelegateCommand]`** or **`[AsyncDelegateCommand]`**. When any listed property changes, the generator wires logic so **`CanExecute`** is re-evaluated (mirrors Prism’s **`ObservesProperty`** behaviour).

```csharp
using Prism.SourceGenerators;

public partial class FormViewModel : Prism.Mvvm.BindableBase
{
    [ObservableProperty] private bool _isValid;
    [ObservableProperty] private bool _isBusy;

    [DelegateCommand(CanExecute = nameof(CanSubmit))]
    [ObservesProperty(nameof(IsValid), nameof(IsBusy))]
    private void Submit() { }

    private bool CanSubmit() => IsValid && !IsBusy;
}
```

The unreleased generator accepts several `nameof` arguments, including properties generated in the same build. Repeating the attribute is also supported. Each distinct property is observed once. Unknown or unreadable properties report **PSG2004** and are omitted without losing other valid subscriptions.

## Related

- [DelegateCommand](/generators/delegate-command)
- [AsyncDelegateCommand](/generators/async-delegate-command)
