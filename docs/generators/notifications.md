---
title: Notifications and attribute forwarding
description: NotifyPropertyChangedFor, NotifyCanExecuteChangedFor, and property-target forwarding.
---
::: tip Languages
This page is also available in [简体中文](/zh-cn/generators/notifications) and [日本語](/ja/generators/notifications).
:::


# Notifications and forwarding

::: info Development build
The behavior below describes the current source tree. The new diagnostics and fixes are unreleased.
:::

## `[NotifyPropertyChangedFor]`

Raises **`PropertyChanged`** for additional property names when the annotated **`[ObservableProperty]`** changes.

```csharp
[ObservableProperty]
[NotifyPropertyChangedFor(nameof(FullName))]
private string _firstName = "";

public string FullName => FirstName + " Smith";
```

Pass a separate `nameof` expression for each name, as in `[NotifyPropertyChangedFor(nameof(FullName), nameof(Initials))]`. You can also repeat the attribute. Duplicate names are removed and invalid targets report **PSG5006**.

## `[NotifyCanExecuteChangedFor]`

Calls **`RaiseCanExecuteChanged()`** on named commands after the property updates. Names may refer to an existing command member **or** the generated property for a method annotated with **`[DelegateCommand]`** / **`[AsyncDelegateCommand]`** (e.g. method **`Save`** → **`SaveCommand`**).

A hand-written field or property must be readable and expose an accessible `RaiseCanExecuteChanged()` method. The lookup includes inherited commands and every explicit command name. **PSG2005** warns about an unresolved name and skips that call. After a successful `SetProperty`, dependent properties are notified, the current value is validated if requested, and then commands are refreshed. A rejected write skips all three steps.

## Forwarding attributes onto the generated property

### Field targets

Attributes that support property targets are forwarded with values bound in the original file, including constants, enum values and `typeof` expressions. Field-only attributes and explicit `[field:]` lists stay on the field. Explicit `[property:]` is recognized, although the compiler may warn with CS0657 on a field declaration. **PSG5007** flags attributes that cannot be forwarded.

```csharp
[ObservableProperty]
[System.Text.Json.Serialization.JsonIgnore]
private string _password = "";
```

### Partial property targets

A partial property shares one set of metadata across both declarations. Keep `JsonIgnore`, `NavigateOnChanged` and validation attributes on the defining declaration. The generated implementation does not duplicate them.

## Related

- [ObservableProperty](/generators/observable-property)
- [DelegateCommand](/generators/delegate-command)
