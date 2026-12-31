---
title: BindableBase attribute
description: Generate INotifyPropertyChanged for types that do not inherit Prism BindableBase.
---
::: tip Languages
This page is also available in [简体中文](/zh-cn/generators/bindable-base) and [日本語](/ja/generators/bindable-base).
:::


# `[BindableBase]`

::: info Development build
The behavior below describes the current source tree. The new diagnostics and fixes are unreleased.
:::

For classes that **do not** inherit **`Prism.Mvvm.BindableBase`** (and do not already implement **INotifyPropertyChanged** through a base type), the generator can emit **`PropertyChanged`**, **`SetProperty<T>`**, **`RaisePropertyChanged`**, and **`OnPropertyChanged`** helpers so you can write Prism-style setters.

```csharp
using Prism.SourceGenerators;

[BindableBase]
public partial class SimpleViewModel
{
    private string _message = "Hello";

    public string Message
    {
        get => _message;
        set => SetProperty(ref _message, value);
    }
}
```

Declare the class or record class as `partial` (**PSG0004**). A generated base and its derived types share one event channel. Compatible public field-like events are reused. Sealed classes get private, nonvirtual helpers. An inherited notification interface alone cannot supply `SetProperty` or a usable event raiser. Check **PSG5004** if a required helper is missing.

## Related

- [ObservableProperty](/generators/observable-property)
- [Diagnostics reference](/diagnostics/reference)
