---
title: ShowDialogCommand
description: Generate DelegateCommand wrappers that call IDialogService.ShowDialog.
---

# ShowDialogCommand

Generate a **`DelegateCommand`** that calls **`IDialogService.ShowDialog`**. The ViewModel must already expose an accessible **`IDialogService`** instance.

```csharp
using Prism.Dialogs; // Prism 9+
// using Prism.Services.Dialogs; // Prism 8
using Prism.Mvvm;
using Prism.SourceGenerators;

public partial class MainViewModel : BindableBase
{
    private readonly IDialogService _dialogService;

    public MainViewModel(IDialogService dialogService) => _dialogService = dialogService;

    [ShowDialogCommand(Name = "ConfirmDelete")]
    private void ConfirmDelete() { }

    partial void OnConfirmDeleteDialogClosed(IDialogResult result)
    {
        // Optional callback after the dialog closes.
    }
}
```

Optional attribute properties: **`CommandName`**, **`DialogServiceMember`**.

The synchronous command calls the service directly. The marked method body is skipped. A method named `OpenAsync` generates `OpenCommand` and the optional callback `OnOpenAsyncDialogClosed`. Both `Name` and `CommandName` leave the callback name unchanged. Give marked methods distinct names.

## Prism 8 vs Prism 9 dialogs

| Prism | Dialog API namespace |
|-------|---------------------|
| **9+** | `Prism.Dialogs` (**Prism.Core**); `RequestClose` is a **`DialogCloseListener`** property |
| **8** | `Prism.Services.Dialogs` (platform assembly); `RequestClose` is an **`event`** |

The service may be an accessible field, readable property or primary constructor parameter. When both APIs are referenced, the service type determines the overload and `IDialogResult` namespace.

## Diagnostics

| ID | When |
|----|------|
| **PSG7101** | No accessible `IDialogService` member |
| **PSG7102** | `[ShowDialogCommand]` missing `Name` |
| **PSG7106** | Missing dialog API |
| **PSG1003** | Invalid or conflicting command or callback name |

## Related

- [DialogAware](/generators/dialog-aware)
- [Container registration](/generators/container-registration) — `[RegisterDialog]`
