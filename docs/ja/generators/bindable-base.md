---
title: BindableBase 属性
description: Prism BindableBase を継承しない型へ INotifyPropertyChanged を生成。
---
::: tip 言語 / Languages
このページは [English](/generators/bindable-base) と [简体中文](/zh-cn/generators/bindable-base) でもご覧いただけます。
:::


# `[BindableBase]`

::: info 開発版
以下は現在のソースツリーの動作です。今回追加された診断と修正は未リリースです。
:::

**`Prism.Mvvm.BindableBase`** を継承しておらず（基底で **INotifyPropertyChanged** も実装していない）クラスに対し、**`PropertyChanged`**、**`SetProperty<T>`**、**`RaisePropertyChanged`**、**`OnPropertyChanged`** などを生成し、Prism 風 setter を書けるようにします。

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

クラスまたは record class は `partial` として宣言します（**PSG0004**）。生成された基底クラスと派生クラスは通知イベントを共有し、互換性のある public フィールド形式のイベントを再利用します。sealed クラスには private の非仮想メソッドを生成します。通知インターフェイスを継承しても `SetProperty` やイベントを発生させるメソッドがない場合は **PSG5004** を確認してください。

## 関連

- [ObservableProperty](/ja/generators/observable-property)
- [診断リファレンス](/ja/diagnostics/reference)
