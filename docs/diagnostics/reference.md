---
title: Diagnostics reference
description: PSG diagnostic IDs, severities, and fixes for MvvmAIO.Prism.SourceGenerators.
---
::: tip Languages
This page is also available in [简体中文](/zh-cn/diagnostics/reference) and [日本語](/ja/diagnostics/reference).
:::


# Diagnostics reference

The following changes target the next release. See the generators and diagnostic descriptors under `Prism.SourceGenerators/` for messages and locations.

::: info Help link
Descriptors point at the product README diagnostics section; **this page** is the preferred human index.

:::

## New diagnostics (unreleased)

| ID | Severity | Meaning |
|---|---|---|
| PSG0009 | Error | Containing type must be partial |
| PSG1003 | Error | Invalid or conflicting command name (including notification members and change hooks) |
| PSG1004 | Error | Invalid timeout or cancellation settings |
| PSG1005 | Error | Synchronous command parameter is a non-nullable value type |
| PSG1006 | Warning | An unconstrained synchronous command argument can be a non-nullable value type |
| PSG4003 | Error | Named scoped registration unavailable |
| PSG4004 | Error | Duplicate navigation/dialog view key or duplicate window key |
| PSG4005 | Error | Open or inaccessible registration type |
| PSG4006 | Error | Dialog view model or window violates Prism constraints |
| PSG4007 | Error | Required Prism registration API missing |
| PSG4008 | Error | Missing required ViewModelType |
| PSG5002 | Error | Unsupported property shape or language version |
| PSG5003 | Warning | Validation requires a public getter |
| PSG5004 | Error | Incompatible notification or validation member |
| PSG5005 | Error | Invalid or conflicting property name (including notification members and change hooks) |
| PSG5006 | Warning | Invalid dependent property |
| PSG5007 | Warning | Attribute cannot be forwarded |
| PSG7009 | Error | Required Prism navigation API missing |
| PSG7010 | Error | Invalid navigation target path |
| PSG7011 | Warning | Binding is inaccessible, hidden or unwritable |
| PSG7106 | Error | Required Prism dialog API missing |
| PSG7107 | Error | Prism 8 dialog needs a compatible Title |

## PSG0001–PSG0006 — `partial` requirements

| ID | Severity | Title |
|----|----------|-------|
| **PSG0001** | Error | Class with `[ObservableProperty]` members must be partial |
| **PSG0002** | Error | Class with command generation attribute must be partial |
| **PSG0003** | Error | Property with `[ObservableProperty]` must be partial |
| **PSG0004** | Error | Class with `[BindableBase]` must be partial |
| **PSG0005** | Error | Class with `[BindableValidator]` must be partial |
| **PSG0006** | Error | `[BindableValidator]` is only supported on classes |

**Code fix:** **MakePartial** is available for **PSG0001–PSG0005, PSG0007–PSG0009** in the IDE (**Ctrl+.** / **Alt+Enter**).

## PSG1001–PSG1002 — command signatures

| ID | Severity | Title |
|----|----------|-------|
| **PSG1001** | Error | Invalid `[DelegateCommand]` method signature |
| **PSG1002** | Error | Invalid `[AsyncDelegateCommand]` method signature |

See [DelegateCommand](/generators/delegate-command) and [AsyncDelegateCommand](/generators/async-delegate-command).

## PSG2001–PSG2006 — names, handlers, signatures

| ID | Severity | Title |
|----|----------|-------|
| **PSG2001** | Warning | Catch handler not found |
| **PSG2002** | Warning | Catch handler has incompatible signature |
| **PSG2003** | Warning | CanExecute member not found |
| **PSG2004** | Warning | Observed property not found |
| **PSG2005** | Warning | `[NotifyCanExecuteChangedFor]` command not found |
| **PSG2006** | Warning | CanExecute member has incompatible signature |

## PSG3002 — AsyncDelegateCommand package

| ID | Severity | Title |
|----|----------|-------|
| **PSG3002** | Error | AsyncDelegateCommand package required for Prism prior to 9.0 |

Install **`MvvmAIO.Prism.SourceGenerators`** and, on **Prism.Core 8.1.97**, **`MvvmAIO.Prism.Bcl.Commands`**, or upgrade to **Prism 9+**.

## PSG4001–PSG4002 — container registration

| ID | Severity | Title |
|----|----------|-------|
| **PSG4001** | Warning | ServiceType is not assignable from implementation type |
| **PSG4002** | Warning | ViewModelType could not be resolved |

See [Container registration](/generators/container-registration).

## PSG5001 — validation

| ID | Severity | Title |
|----|----------|-------|
| **PSG5001** | Warning | `[NotifyDataErrorInfo]` requires `BindableValidator` or `[BindableValidator]` |

`[NotifyDataErrorInfo]` is only effective when the containing type inherits from `BindableValidator` or is annotated with `[BindableValidator]`. Without it the generated setter will not call `ValidateProperty`. See [BindableValidator](/generators/bindable-validator).

## PSG6001 — partial property suggestion

| ID | Severity | Title |
|----|----------|-------|
| **PSG6001** | Info | Use partial property for `[ObservableProperty]` (C# 13+) |

**Code fix:** Convert field-backed `[ObservableProperty]` to a partial property when C# 13+ is enabled.

## PSG0007–PSG0008 — Navigation & dialog awareness

| ID | Severity | Title |
|----|----------|-------|
| **PSG0007** | Error | Class with `[NavigationAware]` must be partial |
| **PSG0008** | Error | Class with `[DialogAware]` must be partial |

**Code fix:** **MakePartial** is available in the IDE.

See [NavigationAware](/generators/navigation-aware) and [DialogAware](/generators/dialog-aware).

## PSG7001–PSG7005 — region navigation commands

| ID | Severity | Title |
|----|----------|-------|
| **PSG7001** | Error | IRegionManager member not found |
| **PSG7002** | Error | Region is required for a navigation command or change handler |
| **PSG7003** | Error | Target is required for `[NavigateCommand]` |
| **PSG7004** | Error | `[NavigateOnChanged]` requires `[ObservableProperty]` |
| **PSG7005** | Error | TargetMember is required for `[NavigateOnChanged]` |

See [NavigateCommand](/generators/navigate-command).

## PSG7101–PSG7102 — dialog service commands

| ID | Severity | Title |
|----|----------|-------|
| **PSG7101** | Error | IDialogService member not found |
| **PSG7102** | Error | Name is required for `[ShowDialogCommand]` |

See [ShowDialogCommand](/generators/show-dialog-command).

## PSG7006–PSG7008 — `[FromNavigationParameter]`

| ID | Severity | Title |
|----|----------|-------|
| **PSG7006** | Error | `[FromNavigationParameter]` can only be applied to fields or properties |
| **PSG7007** | Warning | `[FromNavigationParameter]` requires `[ObservableProperty]` |
| **PSG7008** | Error | `[FromNavigationParameter]` key cannot be empty |

See [NavigationAware](/generators/navigation-aware).

## PSG7103–PSG7105 — `[FromDialogParameter]`

| ID | Severity | Title |
|----|----------|-------|
| **PSG7103** | Error | `[FromDialogParameter]` can only be applied to fields or properties |
| **PSG7104** | Warning | `[FromDialogParameter]` requires `[ObservableProperty]` |
| **PSG7105** | Error | `[FromDialogParameter]` key cannot be empty |

See [DialogAware](/generators/dialog-aware).

## Next

- [Generators overview](/generators/)
- [Contributing](/contributing)

## Fixing nested types

In the next release, Fix All for missing `partial` on types updates siblings and shared containing classes together within the selected document, project or solution. A non-repeatable class attribute belongs on just one part. Remove any duplicate reported by CS0579.
