---
title: ObservesProperty
description: プロパティ変更時にコマンドの CanExecute を再評価。
---
::: tip 言語 / Languages
このページは [English](/generators/observes-property) と [简体中文](/zh-cn/generators/observes-property) でもご覧いただけます。
:::


# `[ObservesProperty]`

**`[DelegateCommand]`** または **`[AsyncDelegateCommand]`** の隣に付けます。列挙したプロパティのいずれかが変わると、**`CanExecute`** を再評価するよう配線します（Prism **`ObservesProperty`** に相当）。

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

未リリースのジェネレーターでは、同じビルドで生成するプロパティを含めて `nameof` 引数を複数指定できます。属性の繰り返しも可能です。各プロパティの購読は 1 回だけ行います。見つからないプロパティや読み取れないプロパティでは **PSG2004** が報告され、他の有効な購読は維持されます。

## 関連

- [DelegateCommand](/ja/generators/delegate-command)
- [AsyncDelegateCommand](/ja/generators/async-delegate-command)
